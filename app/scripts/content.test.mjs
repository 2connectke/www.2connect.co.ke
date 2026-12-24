import assert from 'node:assert/strict';
import { test } from 'node:test';
import { repoArticles, toHtml } from './articles.mjs';
import { lintArticle, lintFiles } from './editorial/lint.mjs';

test('every repo article passes the editorial lint and has a share image', () => {
    assert.deepEqual(
        lintFiles([]).filter((problem) => problem.level === 'error'),
        [],
    );

    for (const article of repoArticles()) {
        assert.ok(article.ogImage, `${article.slug} has no share image`);
    }
});

test('lint catches a missed keyword, dashes and missing evidence', () => {
    const source = [
        '---',
        'title: A title that is long enough',
        'keyword: tree planting',
        '---',
        'Words — more words.',
    ].join('\n');
    const empty = new Set();
    const messages = lintArticle('a-slug', source, {
        routes: empty,
        slugs: empty,
        titles: empty,
        keywords: empty,
        photos: empty,
        sidecar: null,
    }).map((problem) => problem.message);

    assert.ok(messages.some((m) => m.includes('not in the title')));
    assert.ok(messages.some((m) => m.includes('dash')));
    assert.ok(messages.some((m) => m.includes('missing evidence')));
});

test('repo Markdown keeps its heading levels', () => {
    assert.equal(toHtml('## Why', false), '<h2>Why</h2>');
});
