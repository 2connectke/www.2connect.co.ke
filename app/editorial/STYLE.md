# 2Connect Pulse: Editorial Playbook

The rulebook for every article in `content/articles/`. Writers, fact-checkers and the lint script all work from this file. If a rule and a habit conflict, the rule wins.

## 1. Why we publish

- **Purpose:** help young people in Kenya find, prepare for and grow through volunteering, and help the organisations that need them. Reach comes from being useful, not from volume.
- **Google's spam policy on scaled content abuse:** many pages made mainly to rank, with little value, are spam whether people or AI wrote them. Every article must pass one test: **is a reader better off for having read it, and does it say something the top results do not?**
- **Trust:** real sources, dates, honest limits and a Kenyan angle that comes from what 2Connect actually does.
- **Hard limits:** no invented facts, quotes, statistics, people, volunteer stories, events, partners or first hand accounts. If we did not do it, we do not say we did. Volunteer stories are written by people, never by this pipeline.

## 2. The daily mix (one per slot, more only in equal numbers)

Subjects are always 2Connect's areas: youth volunteering and volunteer matching, community service and cleanups, environment, wellbeing and peer support, volunteer training and skills, youth leadership and campus clubs, internships and attachments, NGO partnerships and volunteer management. No politics, elections, crypto or general lifestyle.

| Slot | `kind` | `category` | What it is | Words |
|---|---|---|---|---|
| Guide | `guide` | Training, Campus life or Wellness | A practical how to or explainer for a young person: one concrete method, steps or checklist. | 800-1,400 |
| News | `news` | News | Real news from the last 7 days that matters to young volunteers, from a primary source, and what it means for the reader. | 400-700 |
| Partner | `partner` | Partners | Useful advice for NGOs, community groups, schools or companies that work with volunteers. Real help even for those who never contact us. | 700-1,100 |

No topic covered in the last 30 days unless it adds new facts (then link the earlier article).

**Punctuation (the lint enforces it):** no em dashes, no en dashes, no hyphens used as dashes, and no more than 3 hyphenated words per article. Code and URLs are exempt.

## 3. Front matter

```
---
title: How to Volunteer in Nairobi on Weekends
date: 2026-12-24
excerpt: 130 to 155 characters that say what the reader gets and use the keyword naturally.
category: Training
author: Mwangi
kind: guide
keyword: volunteer in Nairobi
cover: 2connect-outreach-02.jpg
coverAlt: Four young people standing together outside a building
ogLines: Volunteer in | Nairobi on | weekends
ogHighlight: 1
ogBubble: Your weekend can count.
ogCta: Read the guide
---
```

- **author:** Mwangi, Kelvin or Eve, taken from the bylines in the run prompt. No prompt byline: pick one at random.
- **title:** 45-55 characters (the site adds " · 2Connect"), never over 60. Contains the keyword. No clickbait.
- **slug** (file name): 3-7 words, lowercase hyphens, keyword words included, no dates.
- **excerpt:** the meta description and card text.
- **ogLines:** 2-4 lines of at most 16 characters, split by `|`: a short headline for the share image. `ogHighlight` is the line to colour (first line is 0). `ogBubble` at most 45 characters. `ogCta` at most 20.

## 4. Opening and closing
- The first sentence gives the answer or the newest fact, under 30 words, with the keyword.
- Within four paragraphs, say why it matters to this reader.
- End on what to do next or the honest limit of what we know. No "In conclusion", no summary.

## 5. Voice
A friendly, well informed peer in Nairobi: warm, direct, encouraging, never preachy. Plain words, active voice, "you" for the reader, "we" only for things 2Connect really does. A little Sheng or Kiswahili is welcome at most once per article. State sourced facts plainly and mark opinions as ours.

## 6. Mechanics
- British English: organisation, programme, organise, centre.
- "24 December 2026". One to nine in words, 10 and up in digits. KES for shillings.
- Sentences average 14-20 words, varied. Paragraphs 1-4 sentences.
- `##` sections and `###` sub sections only. Headings state the point.
- No exclamation marks, no emoji. Lists only for parallel items or steps.
- Link a claim to its source with descriptive text.

## 7. Sourcing and accuracy (non-negotiable)
1. Every factual claim traces to a source we read. Prefer official publications, government, UN and the organisation involved. News sites are for finding the primary source.
2. Two sources for anything surprising.
3. Check dates and that "new" is new. Copy numbers exactly and say who measured them.
4. Our own words and structure; quote at most a short phrase.
5. Every article has an evidence file in `editorial/sources/<slug>.md`.
6. Leave out what cannot be verified.
7. **Wellbeing articles:** everyday wellbeing and peer support only, backed by WHO, the Ministry of Health or similar. No diagnosis, treatment or medication advice. Say plainly that peer support is not professional care and when to seek it. Anything about self harm, suicide, abuse, or clinical conditions is not written.
8. **Held for a human:** health, legal, money, politics, violence or disasters, named private people, anything involving children under 18.

## 8. Sounding human
Avoid stock openers and closers, filler transitions (moreover, furthermore), inflated words (delve, seamless, leverage, unlock, pivotal), "not just X but Y", triads on autopilot and paragraphs that all look alike. Start from a real detail. Include one thing a generic article would miss: a cost, a limit, a local consequence, a common mistake.

## 9. SEO checklist
- One primary `keyword` per article, used in the title, the first 100 words, at least one `##` heading, the excerpt and the slug. Written naturally, never stuffed.
- Match the search intent: how to for tasks, plain answers for questions.
- Phrase some headings as the questions people search.
- 2-4 internal links with descriptive anchor text: site pages and, where useful, related earlier articles (`/articles/<slug>`). 1-3 external links to authoritative sources.
- Say Kenya, Nairobi or the county where it is true and useful.

## 10. Pointing to 2Connect without selling
About 85% useful on its own, 15% pointing to us. One invitation near the end, only if it fits:
- Volunteers: [volunteer matching](/services/volunteer-matching), [events](/events), [contact](/contact)
- Organisations: [volunteer management](/services/volunteer-management), [contact](/contact)
- Training, wellness, attachments: [what we do](/services)
Never claim numbers, partners, results, prices or placements that are not in the site files read above. No job or placement guarantees.
