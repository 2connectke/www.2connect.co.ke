import { contact } from '@/data/site';
import { Link } from '@/lib/router';

// A link without an href is a page that is not written yet.
const columns: { title: string; links: { label: string; href?: string }[] }[] =
    [
        {
            title: 'Product',
            links: [
                { label: 'How it works', href: '/hub/how-it-works' },
                { label: 'Features', href: '/hub/features' },
                { label: 'For volunteers', href: '/hub/volunteers' },
            ],
        },
        {
            title: 'Trust',
            links: [
                { label: 'Safety and data', href: '/hub/safety' },
                { label: 'Privacy notice' },
                { label: 'Terms' },
            ],
        },
        {
            title: '2Connect',
            links: [
                { label: '2connect.co.ke', href: '/' },
                { label: 'Contact', href: '/contact' },
                { label: 'Get early access', href: '/hub/early-access' },
            ],
        },
    ];

export default function HubFooter() {
    return (
        <footer className="overflow-hidden bg-ink text-white">
            <div className="hub-wrap pt-16 pb-8">
                <div className="grid gap-10 lg:grid-cols-12">
                    <div className="lg:col-span-5">
                        <p className="font-display text-2xl font-bold">
                            2Connect Hub
                        </p>
                        <p className="mt-3 text-[0.95rem] leading-relaxed text-white/70">
                            Volunteers, shifts and records in one place.
                            <br />A service by 2Connect.
                        </p>
                        <a
                            href={`mailto:${contact.email}`}
                            className="mt-8 inline-block font-display text-2xl font-bold break-all hover:text-sun"
                        >
                            {contact.email}
                        </a>
                        <p className="mt-2 text-sm text-white/70">
                            <a
                                href={contact.phoneHref}
                                className="hover:text-white"
                            >
                                {contact.phone}
                            </a>{' '}
                            · {contact.location}
                        </p>
                    </div>
                    <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-7">
                        {columns.map((column) => (
                            <div key={column.title}>
                                <h2 className="mb-4 text-xs font-bold tracking-wider text-white/55 uppercase">
                                    {column.title}
                                </h2>
                                <ul className="space-y-2.5 text-[0.95rem]">
                                    {column.links.map((link) => (
                                        <li key={link.label}>
                                            {link.href ? (
                                                <Link
                                                    href={link.href}
                                                    className="hover:text-sun"
                                                >
                                                    {link.label}
                                                </Link>
                                            ) : (
                                                <span>{link.label}</span>
                                            )}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        ))}
                    </div>
                </div>
                <p
                    aria-hidden
                    className="mt-14 font-display text-[clamp(4rem,11vw,9.5rem)] leading-none font-extrabold tracking-[-0.04em] text-ink-soft select-none"
                >
                    2Connect
                </p>
                <p className="mt-8 text-sm text-white/55">
                    © {new Date().getFullYear()} 2Connect. Your action. Your
                    impact.
                </p>
            </div>
        </footer>
    );
}
