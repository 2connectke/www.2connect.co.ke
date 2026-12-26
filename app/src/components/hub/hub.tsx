/** Building blocks shared by the 2Connect Hub pages. */
import type { ReactNode } from 'react';
import ButtonLink from '@/components/site/button-link';
import OverlapMark from '@/components/site/overlap-mark';
import { Reveal, RevealLines } from '@/components/site/reveal';
import { cn } from '@/lib/utils';

export function HubEyebrow({
    children,
    className,
}: {
    children: ReactNode;
    className?: string;
}) {
    return (
        <p
            className={cn(
                'flex items-center gap-3 text-xs font-bold tracking-wide text-body uppercase',
                className,
            )}
        >
            <span aria-hidden className="flex gap-0.5">
                <span className="size-1.5 rounded-[2px] bg-green-700" />
                <span className="size-1.5 rounded-[2px] bg-sun" />
                <span className="size-1.5 rounded-[2px] bg-azure" />
            </span>
            {children}
        </p>
    );
}

export const headline =
    'font-display font-extrabold tracking-[-0.025em] leading-[1.06]!';
export const h1Size = 'text-[clamp(2.75rem,5.3vw,4.75rem)]';
export const h2Size = 'text-[clamp(2.25rem,4.45vw,4rem)]';

/** Page opening: label, two-tone headline and one line of introduction. */
export function HubHero({
    label,
    title,
    intro,
}: {
    label: string;
    title: [string, string];
    intro: string;
}) {
    return (
        <section className="hub-wrap pt-36 pb-16 lg:pt-40 lg:pb-24">
            <HubEyebrow>{label}</HubEyebrow>
            <RevealLines
                as="h1"
                immediate
                lines={[title[0], <span className="text-sun">{title[1]}</span>]}
                className={cn('mt-5', headline, h1Size)}
            />
            <p className="mt-5 text-lg leading-relaxed text-body">{intro}</p>
        </section>
    );
}

const dots = ['bg-sun text-ink', 'bg-azure text-white', 'bg-navy text-white'];

export function NumberDot({
    n,
    tone = n,
    className,
}: {
    n: number;
    /** 1 sun, 2 azure, 3 navy; follows the number unless given. */
    tone?: number;
    className?: string;
}) {
    return (
        <span
            aria-hidden
            className={cn(
                'grid size-11 shrink-0 place-items-center rounded-full font-bold',
                dots[(tone - 1) % 3],
                className,
            )}
        >
            {n}
        </span>
    );
}

export function CardGrid({ cards }: { cards: [string, string][] }) {
    return (
        <ul className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 lg:gap-6">
            {cards.map(([title, text], i) => (
                <Reveal as="li" key={title} delay={(i % 3) * 0.08}>
                    <div className="h-full min-h-52 rounded-3xl bg-white p-7">
                        <NumberDot n={i + 1} />
                        <h3 className="mt-8 font-display text-[1.375rem] font-bold">
                            {title}
                        </h3>
                        <p className="mt-2 max-w-72 leading-relaxed text-body">
                            {text}
                        </p>
                    </div>
                </Reveal>
            ))}
        </ul>
    );
}

/** Closing call to action on every Hub page. */
export function HubCta({ title }: { title: [string, string] }) {
    return (
        <section className="bg-azure-soft py-20">
            <div className="hub-wrap grid items-center gap-12 lg:grid-cols-12">
                <div className="lg:col-span-7">
                    <HubEyebrow>Bring your team</HubEyebrow>
                    <RevealLines
                        lines={title}
                        className={cn(
                            'mt-5',
                            headline,
                            'text-[clamp(2.25rem,4.7vw,4.25rem)]',
                        )}
                    />
                    <p className="mt-5 leading-relaxed text-body">
                        We are opening to partner organisations first, and will
                        set you up ourselves.
                    </p>
                    <div className="mt-6 flex flex-col gap-2.5 sm:flex-row">
                        <ButtonLink
                            href="/hub/early-access"
                            variant="navy"
                            className="justify-between"
                        >
                            Get early access
                        </ButtonLink>
                        <ButtonLink
                            href="/contact"
                            variant="paper"
                            className="justify-between"
                        >
                            Talk to sales
                        </ButtonLink>
                    </div>
                </div>
                <div className="mx-auto hidden w-full max-w-md sm:block lg:col-span-5">
                    <OverlapMark ring="#e3f3fc" />
                </div>
            </div>
        </section>
    );
}

/** A screen from the product inside a phone outline. */
export function Phone({
    src,
    alt,
    className,
}: {
    src: string;
    alt: string;
    className?: string;
}) {
    return (
        <div
            className={cn(
                'overflow-hidden rounded-[2.5rem] border-8 border-ink bg-paper',
                className,
            )}
        >
            <img
                src={src}
                alt={alt}
                width={780}
                height={1688}
                className="block h-auto w-full"
            />
        </div>
    );
}
