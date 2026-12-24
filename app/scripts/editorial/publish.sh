#!/usr/bin/env bash
# Turns editorial/runs/<date>/result.json into GitHub pull requests. Run from app/ in a worktree: scripts/editorial/publish.sh <date>
# Nothing is ever merged here. Articles marked "publish" go in one PR, "hold" ones in a separate "[Review needed]" PR.
#   ARTICLES_PUBLISH_MODE=dry   print what would happen; no git writes
set -euo pipefail
DATE=${1:?usage: publish.sh <date>}; RUN=editorial/runs/$DATE; MODE=${ARTICLES_PUBLISH_MODE:-pr}
[ -f "$RUN/result.json" ] || { echo "publish: $RUN/result.json missing" >&2; exit 1; }
: > "$RUN/prs.txt"
BASE=$(git rev-parse HEAD)

# slug<TAB>title<TAB>reason for every article with the given status; refuses odd slugs and missing files.
pick() { node -e '
  const fs = require("fs"), r = JSON.parse(fs.readFileSync(process.argv[1], "utf8"));
  for (const a of r.articles ?? []) if (a.status === process.argv[2]) {
    if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(a.slug) || ![`content/articles/${a.slug}.md`, `editorial/sources/${a.slug}.md`, `public/og/articles/${a.slug}.jpg`].every((f) => fs.existsSync(f))) { console.error(`skipping ${a.slug}: bad slug or missing file`); continue; }
    console.log([a.slug, a.title, a.reason].map((s) => String(s ?? "").replace(/[\t\n\r]+/g, " ")).join("\t"));
  }' "$RUN/result.json" "$1"; }

open_pr() { # branch title intro line...
  local branch=$1 title=$2 body=$3 line slug name reason; shift 3
  if [ "$MODE" = dry ]; then echo "(dry run) $title" >> "$RUN/prs.txt"; return; fi
  git ls-remote --exit-code --heads origin "$branch" >/dev/null 2>&1 && branch=$branch-$(date +%H%M)
  git switch -q -c "$branch" "$BASE"
  for line in "$@"; do
    IFS=$'\t' read -r slug name reason <<<"$line"
    git add "content/articles/$slug.md" "editorial/sources/$slug.md" "public/og/articles/$slug.jpg"
    body+=$'\n'"- **$name**${reason:+: $reason}"
  done
  git commit -q -m "$title"
  git push -q origin "$branch"
  gh pr create --base main --head "$branch" --title "$title" --body "$body" >> "$RUN/prs.txt"
}

mapfile -t pub < <(pick publish); mapfile -t hold < <(pick hold)
if [ "${#pub[@]}" -gt 0 ]; then
  open_pr "articles/$DATE" "content: ${#pub[@]} article(s) for $DATE" \
    "Daily articles: researched, fact-checked, edited and linted. Evidence is in app/editorial/sources. Merging deploys to the sandbox; merge GitLab dev into main to go live."$'\n' "${pub[@]}"
fi
if [ "${#hold[@]}" -gt 0 ]; then
  open_pr "articles/$DATE-review" "[Review needed] ${#hold[@]} article(s) for $DATE" \
    "Held for your decision. Merge to publish, or close to discard."$'\n' "${hold[@]}"
fi
cat "$RUN/prs.txt"
