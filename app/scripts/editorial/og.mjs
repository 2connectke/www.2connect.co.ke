// Writes public/og/articles/<slug>.jpg (1200x630) from each article's front matter.
// Usage: node scripts/editorial/og.mjs [slug...]   (default: articles that have none)
// Same card layout as the Sigma Africa generator, in 2Connect colours. Needs Chromium:
// `npx playwright install chromium` once. The images are committed, so builds never need it.
import { existsSync } from 'node:fs';
import { mkdir, readFile } from 'node:fs/promises';
import process from 'node:process';
import { chromium } from 'playwright';
import { repoArticles } from '../articles.mjs';

const b64 = async (file) => (await readFile(file)).toString('base64');
const esc = (value) =>
    String(value).replace(
        /[&<>"]/g,
        (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c],
    );
const logo = await b64('public/assets/images/connect_long_logo.png');

// Brand tokens from src/app.css.
const C = {
    sun: '#fe9717',
    sunDeep: '#e57d00',
    azure: '#0098e3',
    navy: '#143584',
    ink: '#0b1236',
    paper: '#fbf8f3',
    body: '#4b5170',
};

async function page(article) {
    const photo = await b64(`public/assets/images/${article.cover}`);
    const lines = article.ogLines.split('|').map((line) => line.trim());
    const longest = Math.max(...lines.map((line) => line.length));
    const size = longest <= 13 ? 68 : 56;
    const highlight = Number(article.ogHighlight ?? 1);
    const heading = lines
        .map(
            (line, i) =>
                `<span class="${i === highlight ? 'hl' : ''}">${esc(line)}</span>`,
        )
        .join('');

    return `<!doctype html><meta charset="utf-8">
<link href="https://fonts.bunny.net/css?family=bricolage-grotesque:700,800|instrument-sans:400,600,700" rel="stylesheet">
<style>
*{box-sizing:border-box;margin:0}
body{width:1200px;height:630px;font-family:'Instrument Sans',sans-serif;background:${C.paper};position:relative;overflow:hidden;color:${C.ink}}
.blob{position:absolute;border-radius:50%}
.card{position:absolute;left:64px;top:62px;width:520px;height:460px;border-radius:40px;box-shadow:0 24px 50px -18px rgba(11,18,54,.45);border:8px solid #fff;transform:rotate(-3deg);background:url(data:image/jpeg;base64,${photo}) 50% 30%/cover}
.chip{position:absolute;left:36px;top:30px;background:#fff;border-radius:22px;padding:8px 18px;box-shadow:0 10px 24px -10px rgba(11,18,54,.4)}.chip img{height:58px;display:block}
.bubble{position:absolute;left:150px;top:500px;background:${C.navy};color:#fff;font-weight:600;font-size:22px;line-height:1.25;padding:14px 22px;border-radius:22px 22px 22px 6px;max-width:380px;box-shadow:0 12px 26px -10px rgba(20,53,132,.6)}
.right{position:absolute;left:640px;top:0;width:500px;height:630px;display:flex;flex-direction:column;justify-content:center;align-items:flex-start}
.kick{display:inline-flex;align-items:center;gap:10px;background:#fff;border-radius:999px;padding:9px 20px;font-size:17px;font-weight:700;letter-spacing:.1em;text-transform:uppercase;box-shadow:0 4px 12px -6px rgba(11,18,54,.35);margin-bottom:26px}
.kick i{width:10px;height:10px;border-radius:50%;background:${C.sun}}
h1{font-family:'Bricolage Grotesque',sans-serif;font-size:${size}px;line-height:1.08;letter-spacing:-.025em;display:flex;flex-direction:column}
.hl{color:${C.sunDeep}}
.cta{margin-top:34px;background:${C.sun};font-weight:700;font-size:25px;padding:16px 36px;border-radius:999px;box-shadow:0 10px 22px -10px rgba(254,151,23,.8)}
.url{margin-top:22px;font-size:22px;font-weight:600;color:${C.body}}
</style>
<div class="blob" style="right:-150px;bottom:-170px;width:480px;height:480px;background:radial-gradient(circle,rgba(0,152,227,.20),rgba(0,152,227,0) 70%)"></div>
<div class="blob" style="left:-120px;top:-120px;width:340px;height:340px;background:radial-gradient(circle,rgba(254,151,23,.30),rgba(254,151,23,0) 70%)"></div>
<span class="blob" style="left:612px;top:56px;width:14px;height:14px;background:${C.sun}"></span>
<span class="blob" style="left:1110px;top:92px;width:12px;height:12px;background:${C.azure}"></span>
<span class="blob" style="left:1050px;top:560px;width:18px;height:18px;background:${C.sun}"></span>
<div class="card"></div>
<div class="chip"><img src="data:image/png;base64,${logo}"></div>
<div class="bubble">${esc(article.ogBubble)}</div>
<div class="right"><span class="kick"><i></i>${esc(article.category)}</span><h1>${heading}</h1><span class="cta">${esc(article.ogCta)} →</span><span class="url">2connect.co.ke</span></div>`;
}

const wanted = process.argv.slice(2);
const articles = repoArticles().filter((article) =>
    wanted.length
        ? wanted.includes(article.slug)
        : !existsSync(`public/og/articles/${article.slug}.jpg`),
);

await mkdir('public/og/articles', { recursive: true });
const browser = await chromium.launch();
const tab = await browser.newPage({ viewport: { width: 1200, height: 630 } });

for (const article of articles) {
    await tab.setContent(await page(article), { waitUntil: 'networkidle' });
    await tab.evaluate(() => document.fonts.ready);
    await tab.screenshot({
        path: `public/og/articles/${article.slug}.jpg`,
        type: 'jpeg',
        quality: 86,
    });
}

await browser.close();
console.log(`wrote ${articles.length} share image(s)`);
