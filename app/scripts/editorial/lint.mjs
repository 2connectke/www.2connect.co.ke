// Article checks from editorial/STYLE.md. Usage: node scripts/editorial/lint.mjs [files...]
// Errors fail `npm test` (and CI); warnings are advice for the editor pass.
import fs from 'node:fs';
import path from 'node:path';
import process from 'node:process';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { parseArticle } from '../articles.mjs';

const root = path.resolve(
    path.dirname(fileURLToPath(import.meta.url)),
    '../..',
);
const BANNED = [
    "in today's",
    'ever-evolving',
    'in the realm of',
    "it's no secret",
    'imagine a world',
    'in conclusion',
    'to sum up',
    'only time will tell',
    "let's dive",
    'dive into',
    'delve',
    'tapestry',
    'game changer',
    'cutting edge',
    'seamless',
    'unlock the',
    'harness the power',
    'leverage',
    'worth noting',
    'important to note',
    'moreover,',
    'furthermore,',
    'interestingly,',
    'plays a vital role',
    'plays a crucial role',
    'a testament to',
    'in the world of',
    'pivotal',
];
const US = [
    'organization',
    'organizations',
    'organize',
    'organizing',
    'analyze',
    'center',
    'color',
    'behavior',
    'realize',
    'recognize',
    'prioritize',
    'utilize',
    'maximize',
    'enrollment',
    'neighbor',
    'neighborhood',
    'counseling',
];
// '2Connect Team' is kept for the articles published before bylines.
const AUTHORS = ['Mwangi', 'Kelvin', 'Eve', '2Connect Team'];
const KINDS = {
    guide: ['Training', 'Campus life', 'Wellness'],
    news: ['News'],
    partner: ['Partners'],
};
const REQUIRED = [
    'title',
    'date',
    'excerpt',
    'category',
    'author',
    'kind',
    'keyword',
    'cover',
    'coverAlt',
    'ogLines',
    'ogBubble',
    'ogCta',
];

const words = (text) => text.toLowerCase().match(/[a-z0-9]+/g) ?? [];
// "volunteer in Nairobi" also matches "volunteer, in Nairobi's": compare words only.
const has = (text, phrase) =>
    ` ${words(text).join(' ')} `.includes(` ${words(phrase).join(' ')} `);

/** ctx: { routes:Set, slugs:Set, titles:Set, keywords:Set, photos:Set, sidecar:string|null } */
export function lintArticle(slug, source, ctx) {
    const out = [];
    const error = (message) => out.push({ level: 'error', message });
    const warn = (message) => out.push({ level: 'warn', message });
    const article = parseArticle(slug, source);
    const { title, excerpt, keyword, markdown: body } = article;

    for (const key of REQUIRED) {
        if (!article[key]) {
            error(`front matter: missing "${key}"`);
        }
    }

    if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(slug)) {
        error('file name must be lowercase letters, numbers and hyphens');
    }

    if (title) {
        if (title.length > 60 || title.length < 20) {
            error(`title is ${title.length} chars (20-60, aim 45-55)`);
        }

        if (ctx.titles.has(title.toLowerCase())) {
            error('another article already has this title');
        }
    }

    if (excerpt && (excerpt.length < 110 || excerpt.length > 165)) {
        error(`excerpt is ${excerpt.length} chars (110-165, aim 130-155)`);
    }

    if (article.date && !/^\d{4}-\d{2}-\d{2}$/.test(article.date)) {
        error('date must be YYYY-MM-DD');
    }

    if (article.author && !AUTHORS.includes(article.author)) {
        error(`author must be one of: ${AUTHORS.join(', ')}`);
    }

    if (article.kind && !KINDS[article.kind]?.includes(article.category)) {
        error(
            `kind "${article.kind}" cannot use category "${article.category}"`,
        );
    }

    if (article.cover && !ctx.photos.has(article.cover)) {
        error(`cover "${article.cover}" is not a usable photo (PHOTOS.md)`);
    }

    const lines = (article.ogLines ?? '').split('|').map((line) => line.trim());

    if (
        article.ogLines &&
        (lines.length < 2 ||
            lines.length > 4 ||
            lines.some((line) => !line || line.length > 16))
    ) {
        error('ogLines needs 2-4 lines of at most 16 characters, split by |');
    }

    if (article.ogBubble?.length > 45 || article.ogCta?.length > 20) {
        error('ogBubble is at most 45 characters, ogCta at most 20');
    }

    // Prose only: code and link targets never trip text rules.
    const prose = body
        .replace(/```[\s\S]*?```/g, ' ')
        .replace(/`[^`]*`/g, ' ')
        .replace(/\]\([^)]*\)/g, ']')
        .replace(/https?:\/\/\S+/g, ' ');
    const everything = `${title}\n${excerpt}\n${prose}`;

    for (const phrase of BANNED) {
        if (everything.toLowerCase().includes(phrase)) {
            error(`banned phrase: "${phrase}"`);
        }
    }

    for (const word of US) {
        if (new RegExp(`\\b${word}\\b`, 'i').test(prose)) {
            error(`US spelling "${word}" (use British English)`);
        }
    }

    if (/!|\p{Extended_Pictographic}/u.test(prose)) {
        error('exclamation mark or emoji in body');
    }

    if (/[\u2013\u2014]|(?<=\S[ \t])-{1,2}(?=\s)/.test(everything)) {
        error('dash used as punctuation; use a full stop or comma');
    }

    const compounds = prose.match(/\b[A-Za-z]+(?:-[A-Za-z]+)+\b/g) ?? [];

    if (compounds.length > 3) {
        error(`${compounds.length} hyphenated words (max 3)`);
    }

    if (/<\/?[a-zA-Z][^>\n]*>/.test(prose)) {
        error('raw HTML in body; use Markdown only');
    }

    if (/^(#|####+)\s/m.test(body)) {
        error('only ## and ### headings (the title is the h1)');
    }

    const count = words(prose).length;

    if (count < 350) {
        error(`only ${count} words (min 350)`);
    }

    if (keyword) {
        const places = {
            title,
            excerpt,
            'first 100 words': words(prose).slice(0, 100).join(' '),
            'a ## heading': (body.match(/^## .*$/gm) ?? []).join('\n'),
        };

        for (const [place, text] of Object.entries(places)) {
            if (!has(text ?? '', keyword)) {
                error(`keyword "${keyword}" is not in the ${place}`);
            }
        }

        const inSlug = words(keyword).filter(
            (word) => word.length > 3 && !slug.split('-').includes(word),
        );

        if (inSlug.length > 1) {
            error(`slug is missing keyword words: ${inSlug.join(', ')}`);
        }

        if (ctx.keywords.has(keyword.toLowerCase())) {
            error(`another article already targets "${keyword}"`);
        }
    }

    const links = [...body.matchAll(/\]\(([^)\s]+)\)/g)].map((m) => m[1]);
    const internal = links.filter((link) => link.startsWith('/'));
    const external = links.filter((link) => /^https?:\/\//.test(link));

    for (const link of internal) {
        const target = link.split(/[#?]/)[0];

        if (
            !ctx.routes.has(target) &&
            !(
                target.startsWith('/articles/') &&
                ctx.slugs.has(target.slice(10))
            )
        ) {
            error(`internal link does not resolve: ${link}`);
        }
    }

    if (internal.length < 2 || internal.length > 5) {
        error(`${internal.length} internal links (2-4)`);
    }

    if (!external.length) {
        error('needs at least one external source link');
    }

    if (!ctx.sidecar) {
        error(`missing evidence file editorial/sources/${slug}.md`);
    } else {
        for (const link of external) {
            if (!ctx.sidecar.includes(link.replace(/[#?].*$/, ''))) {
                error(`external link not in the sources file: ${link}`);
            }
        }
    }

    if (article.kind === 'guide' && count > 1600) {
        warn(`${count} words, is it too long?`);
    }

    return out;
}

/** Lints the given article files (default all) against the rest of the repo. */
export function lintFiles(files) {
    const dir = path.join(root, 'content/articles');
    const all = fs.existsSync(dir)
        ? fs.readdirSync(dir).filter((file) => file.endsWith('.md'))
        : [];
    const read = (file) => fs.readFileSync(path.join(dir, file), 'utf8');
    const others = all.map((file) =>
        parseArticle(file.slice(0, -3), read(file)),
    );
    const seo = JSON.parse(
        fs.readFileSync(path.join(root, 'src/data/seo.json'), 'utf8'),
    );
    const routes = new Set(
        Object.values(seo.pages)
            .filter((page) => !page.private)
            .map((page) => page.path),
    );
    const photos = new Set(
        fs
            .readdirSync(path.join(root, 'public/assets/images'))
            .filter(
                (file) =>
                    /^2connect-[a-z]+-\d{2}\.jpg$/.test(file) &&
                    file !== '2connect-founder.jpg',
            ),
    );

    return (files.length ? files : all).flatMap((file) => {
        const slug = path.basename(file, '.md');
        const rest = others.filter((other) => other.slug !== slug);
        const lower = (key) =>
            new Set(rest.map((other) => other[key]?.toLowerCase()));
        const sidecarFile = path.join(root, `editorial/sources/${slug}.md`);

        return lintArticle(slug, read(`${slug}.md`), {
            routes,
            photos,
            slugs: new Set(others.map((other) => other.slug)),
            titles: lower('title'),
            keywords: lower('keyword'),
            sidecar: fs.existsSync(sidecarFile)
                ? fs.readFileSync(sidecarFile, 'utf8')
                : null,
        }).map((problem) => ({ ...problem, slug }));
    });
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
    const problems = lintFiles(process.argv.slice(2));

    for (const { level, slug, message } of problems) {
        console.log(
            `${level === 'error' ? 'ERROR' : 'warn '} ${slug}: ${message}`,
        );
    }

    const errors = problems.filter((problem) => problem.level === 'error');

    console.log(errors.length ? `${errors.length} error(s)` : 'lint passed');
    process.exit(errors.length ? 1 : 0);
}
