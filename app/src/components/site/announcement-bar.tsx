import { Link } from '@/lib/router';
import { cn } from '@/lib/utils';

const button =
    'rounded-full px-3 py-1.5 text-xs font-semibold whitespace-nowrap transition-colors sm:px-4';

/**
 * Strip above the main menu announcing 2Connect Hub. It folds away once the
 * reader scrolls. PublicLayout leaves room for its height (h-12).
 */
export default function AnnouncementBar({ hidden }: { hidden: boolean }) {
    return (
        <aside
            aria-label="Announcement"
            inert={hidden}
            className={cn(
                'overflow-hidden bg-ink text-white transition-[height] duration-500 ease-out-expo',
                hidden ? 'h-0' : 'h-12',
            )}
        >
            <div className="flex h-12 items-center justify-center gap-2 px-3 sm:gap-4">
                <p className="min-w-0 text-xs leading-tight sm:text-sm">
                    <span className="block font-bold text-sun sm:mr-2 sm:inline">
                        Coming soon
                    </span>
                    <strong>2Connect Hub</strong>
                    <span className="max-md:hidden">
                        , our volunteer management system
                    </span>
                </p>
                <Link
                    href="/hub"
                    className={cn(
                        button,
                        'border border-white/30 hover:bg-white hover:text-ink',
                    )}
                >
                    Learn more
                </Link>
                <Link
                    href="/hub/early-access"
                    className={cn(
                        button,
                        'bg-sun text-ink hover:bg-white max-sm:hidden',
                    )}
                >
                    Early access
                </Link>
            </div>
        </aside>
    );
}
