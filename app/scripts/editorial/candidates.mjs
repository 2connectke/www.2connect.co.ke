// Usage: node scripts/editorial/candidates.mjs <out.json>
// Fetches every feed in editorial/sources.json and writes recent stories we have not covered yet.
import { mkdir, readdir, readFile, writeFile } from 'node:fs/promises';
import { dirname } from 'node:path';
import process from 'node:process';
import { parseFeed } from './feeds.mjs';

const out = process.argv[2];

if (!out) {
    console.error('Usage: node scripts/editorial/candidates.mjs <out.json>');
    process.exit(1);
}

const { feeds, maxAgeHours } = JSON.parse(
    await readFile('editorial/sources.json', 'utf8'),
);
const cutoff = Date.now() - maxAgeHours * 3_600_000;

// Links already used in an article or its evidence file are never offered again.
const seen = new Set();

for (const dir of ['editorial/sources', 'content/articles']) {
    for (const file of await readdir(dir).catch(() => [])) {
        const text = await readFile(`${dir}/${file}`, 'utf8');

        for (const url of text.match(/https?:\/\/[^\s)>"']+/g) ?? []) {
            seen.add(url.replace(/[.,]$/, ''));
        }
    }
}

const results = await Promise.allSettled(
    feeds.map(async (feed) => {
        const response = await fetch(feed.url, {
            headers: {
                'User-Agent': 'Mozilla/5.0 (compatible; 2ConnectPulseBot/1.0)',
            },
            signal: AbortSignal.timeout(20_000),
        });

        if (!response.ok) {
            throw new Error(`HTTP ${response.status}`);
        }

        return parseFeed(await response.text()).map((item) => ({
            ...item,
            source: feed.name,
        }));
    }),
);
const failedFeeds = results.flatMap((result, index) =>
    result.status === 'rejected'
        ? [`${feeds[index].name}: ${result.reason.message}`]
        : [],
);
const items = results
    .flatMap((result) => (result.status === 'fulfilled' ? result.value : []))
    .filter(
        (item) =>
            item.date &&
            Date.parse(item.date) >= cutoff &&
            !seen.has(item.link),
    )
    .sort((a, b) => b.date.localeCompare(a.date));

await mkdir(dirname(out), { recursive: true });
await writeFile(
    out,
    JSON.stringify({ failedFeeds, count: items.length, items }, null, 1),
);
console.log(
    `${items.length} candidates from ${feeds.length - failedFeeds.length}/${feeds.length} feeds -> ${out}`,
);
