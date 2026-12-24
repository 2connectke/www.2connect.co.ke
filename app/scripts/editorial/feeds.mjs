// Parses RSS/Atom text into [{title, link, date, summary}]. Regex-light on purpose: we only need these four fields.
const strip = (s = '') =>
    s
        .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1')
        .replace(/<[^>]*>/g, ' ')
        .replace(/&amp;/g, '&')
        .replace(/&lt;/g, '<')
        .replace(/&gt;/g, '>')
        .replace(/&quot;/g, '"')
        .replace(/&#0?39;|&apos;/g, "'")
        .replace(/&nbsp;/g, ' ')
        .replace(/&#(\d+);/g, (_, d) => String.fromCodePoint(+d))
        .replace(/&#x([\da-f]+);/gi, (_, h) =>
            String.fromCodePoint(parseInt(h, 16)),
        )
        .replace(/\s+/g, ' ')
        .trim();
const pick = (block, tag) =>
    block.match(new RegExp(`<${tag}[^>]*>([\\s\\S]*?)</${tag}>`, 'i'))?.[1];

export function parseFeed(xml) {
    const blocks = xml.match(/<(item|entry)[\s>][\s\S]*?<\/\1>/gi) ?? [];

    return blocks
        .map((b) => {
            const link =
                strip(pick(b, 'link') ?? '') ||
                b.match(/<link[^>]*href=["']([^"']+)["']/i)?.[1] ||
                strip(pick(b, 'guid') ?? '');
            const when = strip(
                pick(b, 'pubDate') ??
                    pick(b, 'published') ??
                    pick(b, 'updated') ??
                    pick(b, 'dc:date') ??
                    '',
            );
            const t = Date.parse(when);

            return {
                title: strip(pick(b, 'title')),
                link,
                date: Number.isNaN(t) ? null : new Date(t).toISOString(),
                summary: strip(
                    pick(b, 'description') ??
                        pick(b, 'summary') ??
                        pick(b, 'content') ??
                        '',
                ).slice(0, 400),
            };
        })
        .filter((x) => x.title && /^https?:\/\//.test(x.link));
}
