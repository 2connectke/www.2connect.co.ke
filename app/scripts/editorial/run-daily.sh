#!/usr/bin/env bash
# Daily article run: research -> write -> fact-check -> edit -> lint -> share images -> build -> pull requests -> notify. Once per day.
#   scripts/editorial/run-daily.sh            normal run (also what the login service calls)
#   FORCE=1 scripts/editorial/run-daily.sh    ignore the once-a-day guard
#   scripts/editorial/run-daily.sh --here     test in the current checkout, no git writes
# Config (optional): ~/.config/2connect-articles/env with NOTIFY_EMAIL, GMAIL_APP_PASSWORD, ARTICLES_MODEL,
# ARTICLES_MAX_USD, ARTICLES_COUNT (default 3), ARTICLES_BASE (default origin/main).
set -uo pipefail
APP=$(cd "$(dirname "$0")/../.." && pwd); REPO=$(dirname "$APP")
STATE=${XDG_STATE_HOME:-$HOME/.local/state}/2connect-articles; DATE=${RUN_DATE:-$(date +%F)}; HERE=0
[ "${1:-}" = "--here" ] && HERE=1
mkdir -p "$STATE/runs"; [ -f "$HOME/.config/2connect-articles/env" ] && set -a && . "$HOME/.config/2connect-articles/env" && set +a
export SSH_AUTH_SOCK=${SSH_AUTH_SOCK:-/run/user/$(id -u)/keyring/ssh} DBUS_SESSION_BUS_ADDRESS=${DBUS_SESSION_BUS_ADDRESS:-unix:path=/run/user/$(id -u)/bus}
# systemd starts with a bare PATH, so find node ourselves (nvm installs live under ~/.nvm).
NVM_BIN=$(ls -d "$HOME"/.nvm/versions/node/*/bin 2>/dev/null | sort -V | tail -1)
export PATH="$HOME/.local/bin:${NVM_BIN:+$NVM_BIN:}$PATH"
export ARTICLES_PUBLISH_MODE=${ARTICLES_PUBLISH_MODE:-pr}; [ $HERE = 1 ] && ARTICLES_PUBLISH_MODE=dry
COUNT=${ARTICLES_COUNT:-3}; BASE=${ARTICLES_BASE:-origin/main}

note() { notify-send -a "2Connect Pulse" "$1" "${2:-}" 2>/dev/null || true; echo "[$(date +%T)] $1 ${2:-}"; }
command -v node >/dev/null || { note "Articles failed" "node not found on PATH"; exit 1; }
exec 9>"$STATE/lock"; flock -n 9 || exit 0
[ "${FORCE:-0}" != 1 ] && [ $HERE = 0 ] && [ "$(cat "$STATE/last-run" 2>/dev/null)" = "$DATE" ] && exit 0
exec > >(tee -a "$STATE/runs/$DATE.log") 2>&1

for i in $(seq 1 40); do curl -sfI -m 5 https://github.com >/dev/null && break; [ "$i" = 40 ] && { note "Articles skipped" "No internet after 10 minutes. Will retry next login."; exit 0; }; sleep 15; done

send_email() { # subject body
  [ -n "${NOTIFY_EMAIL:-}" ] && [ -n "${GMAIL_APP_PASSWORD:-}" ] || return 0
  printf '%s\n' "$2" | "$APP/scripts/editorial/send-mail.py" "$1" || note "Email not sent" "SMTP error, check the app password"
}

cd "$REPO"
if [ $HERE = 1 ]; then WORK=$REPO; else
  git fetch -q origin || { note "Articles failed" "git fetch failed (ssh key loaded?)"; exit 1; }
  git cat-file -e "$BASE:app/editorial/PIPELINE.md" 2>/dev/null || { note "Articles waiting" "Merge the pipeline pull request into main first, then it will run."; exit 0; }
  WORK=$STATE/work; git worktree remove --force "$WORK" 2>/dev/null; rm -rf "$WORK"
  git worktree add -q --detach "$WORK" "$BASE" && ln -s "$APP/node_modules" "$WORK/app/node_modules" || { note "Articles failed" "could not create worktree"; exit 1; }
fi
cd "$WORK/app"; RUN=editorial/runs/$DATE; rm -rf "$RUN"; mkdir -p "$RUN"

# A fresh random order each day, so each writer gets one of the three.
BYLINES=$(shuf -e Mwangi Kelvin Eve | paste -sd, -)

note "Writing today's articles" "Research, writing and fact-checking has started."
TOOLS=(Read Write Edit Glob Grep WebFetch WebSearch Agent ToolSearch 'Bash(node scripts/editorial/*)' 'Bash(npm run types:check)' 'Bash(npm test)' 'Bash(npm run build)' 'Bash(ls *)' 'Bash(mkdir *)' 'Bash(date *)')
# Topics waiting in unmerged pull requests are not in the checkout yet.
OPEN=$(gh pr list --state open --limit 30 --json headRefName,files --jq '.[] | select(.headRefName | startswith("articles/")) | .files[].path | select(startswith("app/content/articles/"))' 2>/dev/null)
PROMPT="$(cat editorial/PIPELINE.md)

Today: $DATE. Run folder: editorial/runs/$DATE. Article count: $COUNT.
Bylines in order, one per article (start again if there are more): $BYLINES.
Already written and waiting for merge (do not repeat these topics): ${OPEN:-none}"
# The tool lists are variadic, so the prompt goes last after "--".
timeout 120m claude -p --model "${ARTICLES_MODEL:-sonnet}" --max-budget-usd "${ARTICLES_MAX_USD:-25}" --permission-mode acceptEdits --strict-mcp-config \
  --disallowedTools 'Bash(git *)' --allowedTools "${TOOLS[@]}" -- "$PROMPT" > "$RUN/agent.log" 2>&1 &
AGENT=$!
# The agent is finished once result.json exists, but its process can linger on shutdown: allow 3 minutes, then stop it.
grace=0
while kill -0 "$AGENT" 2>/dev/null; do
  if [ -f "$RUN/result.json" ]; then grace=$((grace + 1)); [ "$grace" -gt 36 ] && { kill "$AGENT" 2>/dev/null; break; }; fi
  sleep 5
done
wait "$AGENT" 2>/dev/null; AGENT_RC=$?

keep() { mkdir -p "$STATE/runs/$DATE"; cp -r "$RUN/." "$STATE/runs/$DATE/" 2>/dev/null; }
# A failed run keeps its worktree, so finished articles are not lost.
fail() { note "Articles failed" "$1 (log: $STATE/runs/$DATE)"; keep; send_email "2Connect Pulse: today's run failed" "$1. Logs: $STATE/runs/$DATE. Files: $WORK"; exit 1; }

[ -f "$RUN/result.json" ] || fail "The writing run ended without a result (exit $AGENT_RC)"
[ "$(node -e 'console.log((JSON.parse(require("fs").readFileSync(process.argv[1]+"/result.json")).articles||[]).length)' "$RUN")" -gt 0 ] || fail "The run produced no articles. $(node -e 'console.log(JSON.parse(require("fs").readFileSync(process.argv[1]+"/result.json")).notes||"")' "$RUN" | cut -c1-300)"
scripts/editorial/publish.sh "$DATE" > "$RUN/publish.log" 2>&1 || fail "Publishing step failed: $(tail -2 "$RUN/publish.log" | tr '\n' ' ')"

SUMMARY=$(node -e '
  const fs = require("fs"), r = JSON.parse(fs.readFileSync(process.argv[1] + "/result.json")), prs = fs.readFileSync(process.argv[1] + "/prs.txt", "utf8").trim();
  const list = (s) => r.articles.filter((a) => a.status === s).map((a) => `  - ${a.title}${s === "hold" ? `\n    why: ${a.reason}` : ""}`);
  console.log([`2Connect Pulse, ${r.date}`, "", "Ready for you to merge:", ...list("publish"), "", "Needs your decision:", ...list("hold"), "", "Pull requests:", prs, "", r.notes ? `Notes: ${r.notes}` : ""].join("\n"));' "$RUN")
keep; echo "$SUMMARY" > "$STATE/runs/$DATE/summary.txt"
note "Articles ready to merge" "$(grep -o 'https://[^ ]*' <<<"$SUMMARY" | tr '\n' ' ')"
send_email "2Connect Pulse: pull request to merge ($DATE)" "$SUMMARY"
[ $HERE = 0 ] && { echo "$DATE" > "$STATE/last-run"; cd "$REPO" && git worktree remove --force "$WORK"; }
echo "$SUMMARY"
