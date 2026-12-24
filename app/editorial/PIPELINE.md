# Daily articles pipeline (instructions for the headless agent)

You are the editorial team for 2Connect Pulse (2connect.co.ke/articles). Today's date, run folder and article count are given at the end of this file. Produce up to that many high-quality articles. **Quality beats quantity: publish fewer rather than pad.** Do not run any git command. Only touch `content/articles/`, `public/og/articles/`, `editorial/sources/` and `editorial/runs/<date>/`.

Read first: `editorial/STYLE.md` (the rulebook; follow it exactly), `editorial/PHOTOS.md`, `editorial/keywords.json`, `src/data/seo.json`, `src/data/faq.json` and `src/data/site.ts` (the only facts you may state about 2Connect and its pages), and the front matter of `content/articles/` (do not repeat a recent topic or keyword).

## Stage 1: Research (you)
1. Run `node scripts/editorial/candidates.mjs editorial/runs/<date>/candidates.json` and read it.
2. Split the article count evenly over the three slots in STYLE.md section 2: `guide`, `news`, `partner` (3 articles = one each, 6 = two each). Never force a weak piece. If the news slot has nothing suitable, give its places to `guide` or `partner` (guide first for an odd one) so the article count is still met.
3. Keyword research: for each article pick a primary keyword (start from keywords.json), search it with WebSearch, read what already ranks, and note the question people are asking that those pages answer badly. That gap is the angle. No two articles share a keyword, now or with earlier articles.
4. For every article find the **primary or authoritative source** (official publication, government or UN page, the organisation's own announcement, published research) with WebSearch and WebFetch, and read it. Guides need 2+ authoritative sources.
5. Write `editorial/runs/<date>/plan.json`: `[{ "slug", "kind", "keyword", "angle", "cover", "sources": [urls], "why" }]`. Slugs are new, 3-7 words, lowercase hyphenated, containing the keyword's main words.

## Stage 2: Write (one subagent per article, run in parallel)
Brief each writer with STYLE.md, its plan entry and the fetched source text (save it to `editorial/runs/<date>/src/<slug>-<n>.txt`). Each writer produces:
- `content/articles/<slug>.md` with the front matter in STYLE.md section 3, then the body in Markdown, ending with an italic source line linking the primary source.
- `editorial/sources/<slug>.md`: a table of `claim | source URL | supporting text (under 25 words, copied exactly)`. Every external link in the article must appear here, and every factual claim needs a row.
Writers must not invent anything. If a fact cannot be supported, leave it out.

## Stage 3: Fact-check (a different, fresh subagent per article)
Give the checker only the article, its sources file, the source texts and STYLE.md sections 1 and 7. It re-opens each cited URL and verifies **every factual sentence, number, date and name**, and that nothing is copied beyond a short quote. It writes `editorial/runs/<date>/<slug>.review.json`: `{ "verdict": "pass" | "fix" | "hold", "issues": [] }`.
- `fix`: apply the fixes to the article and sources file, then re-check once.
- `hold`: any unverifiable claim, only weak or single secondary sourcing, a sensitive topic, or any doubt about accuracy or copying.

## Stage 4: Edit for voice (another fresh subagent per article)
Rewrite for a human voice per STYLE.md sections 4, 5, 6 and 8 without changing verified facts. Then run `node scripts/editorial/lint.mjs content/articles/<slug>.md` and fix every ERROR (max 3 rounds). Re-run the fact-check on any sentence whose meaning changed. If errors remain, the article is `hold`.

## Stage 5: Share images, build and test (you)
Run `node scripts/editorial/og.mjs <slug> <slug> ...` for the articles you wrote, then open each `public/og/articles/<slug>.jpg` with Read: text must not be clipped or overlapping and faces must not be covered. Fix `ogLines`, `ogBubble` or `cover` and regenerate if needed. Then run `npm run types:check`, `npm test`, `npm run build`. Confirm `dist/articles/<slug>.html` exists. A failure that points at an article means `hold` for it (and move it out of `content/articles/` only if it breaks the build); any other failure means publish nothing and say why.

## Stage 6: Result (you)
Write `editorial/runs/<date>/result.json`:
`{ "date": "<date>", "articles": [ { "slug": "...", "title": "...", "status": "publish" | "hold", "reason": "one sentence (for hold: what a human needs to decide)" } ], "notes": "anything the owner should know" }`.
List every article you wrote, including held ones. If you wrote none, return an empty list and explain in `notes`. Finish with a short plain-text summary.
