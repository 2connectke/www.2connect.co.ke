import { SocialGlyph } from '@/components/site/social-icons';
import type { Article } from '@/lib/articles';
import { cn } from '@/lib/utils';
import { whatsappUrl } from '@/lib/whatsapp';

/** Sends the article's title, summary and link to someone on WhatsApp. */
const ShareButton = ({
    article,
    className,
}: {
    article: Article;
    className?: string;
}) => (
    <a
        href={whatsappUrl(
            `*${article.title}*\n\n${article.excerpt}\n\nRead it here: ${window.location.origin}/articles/${article.slug}`,
        )}
        target="_blank"
        rel="noreferrer"
        className={cn(
            'inline-flex items-center gap-2 rounded-full border border-ink/15 px-5 py-2.5 text-sm font-semibold text-ink transition-colors hover:border-ink hover:bg-ink hover:text-white',
            className,
        )}
    >
        <SocialGlyph network="whatsapp" className="size-4" />
        Share on WhatsApp
    </a>
);

export default ShareButton;
