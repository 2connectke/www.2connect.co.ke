import { Check } from 'lucide-react';
import {
    h1Size,
    h2Size,
    headline,
    HubCta,
    HubEyebrow,
    NumberDot,
    Phone,
} from '@/components/hub/hub';
import ButtonLink from '@/components/site/button-link';
import OverlapMark from '@/components/site/overlap-mark';
import { Reveal, RevealLines } from '@/components/site/reveal';
import { cn } from '@/lib/utils';

const pains = [
    'Forty people said yes. Twelve showed up.',
    'The sign-in sheet got rained on, hours and all.',
    'Your donor wants hours served. You have a guess.',
    'A student needs hours signed. Nobody remembers.',
];

const gains: [string, string][] = [
    [
        'Fill every shift',
        'Invite, accept or decline, and find a stand-in when someone drops out.',
    ],
    [
        'Any phone works',
        'App for smartphones, SMS for basic phones, or a supervisor marks them.',
    ],
    [
        'Checked before it counts',
        'Hours count only after a supervisor has signed them off.',
    ],
];

const sides = [
    {
        title: 'Run it from one place.',
        card: 'bg-ink text-white',
        tick: 'text-sun',
        items: [
            'Searchable volunteer records',
            'Shifts, tasks and supervisors together',
            'Refund and stipend requests with approvals',
            'Reports for your board and donors',
        ],
    },
    {
        title: 'Proof they can carry.',
        card: 'bg-sun-soft text-ink',
        tick: 'text-navy',
        items: [
            'A record of verified hours',
            'Certificates anyone can check',
            'Clear tasks and someone to check in with',
            'Their details seen only by those who need them',
        ],
    },
];

export default function Hub() {
    return (
        <>
            <section className="hub-wrap grid items-center gap-10 pt-32 pb-20 lg:min-h-[46rem] lg:grid-cols-12 lg:pt-36">
                <div className="lg:col-span-7">
                    <HubEyebrow>
                        Volunteer management, built for how Kenya volunteers
                    </HubEyebrow>
                    <RevealLines
                        as="h1"
                        immediate
                        lines={[
                            'Know who',
                            <span className="text-sun">showed up.</span>,
                        ]}
                        className={cn(
                            'mt-5',
                            headline,
                            h1Size,
                            'lg:text-[clamp(3.5rem,6.4vw,5.75rem)]',
                        )}
                    />
                    <p className="mt-6 max-w-xl text-lg leading-relaxed text-body">
                        One place for NGOs, community groups and campus clubs to
                        bring volunteers on board, schedule them and count every
                        checked hour.
                    </p>
                    <div className="mt-10 flex flex-col gap-2.5 sm:flex-row lg:mt-14">
                        <ButtonLink
                            href="/hub/early-access"
                            variant="navy"
                            className="justify-between"
                        >
                            Get early access
                        </ButtonLink>
                        <ButtonLink
                            href="/hub/how-it-works"
                            variant="paper"
                            className="justify-between"
                        >
                            See how it works
                        </ButtonLink>
                    </div>
                </div>
                <div className="mx-auto w-full max-w-[30rem] lg:col-span-5">
                    <OverlapMark />
                </div>
            </section>

            <section className="overflow-hidden bg-ink py-12 text-white lg:py-[4.5rem]">
                <div className="hub-wrap">
                    <HubEyebrow className="hidden text-white/70 sm:flex">
                        One place
                    </HubEyebrow>
                    <h2 className={cn('mt-4', headline, h2Size)}>
                        <span className="hidden sm:inline">
                            Your whole programme,
                            <br />
                        </span>
                        <span className="sm:hidden">On one screen.</span>
                        <span className="hidden text-sun sm:inline">
                            on one screen.
                        </span>
                    </h2>
                    <Reveal className="relative mt-10 lg:mt-14 lg:pb-4">
                        <img
                            src="/assets/hub/roster.webp"
                            alt="Weekly roster in 2Connect Hub, showing shifts, open spots and a clash to fix"
                            width={2160}
                            height={1350}
                            loading="lazy"
                            className="hidden h-auto rounded-2xl border-[10px] border-ink-soft sm:block sm:w-full lg:w-[80%]"
                        />
                        <Phone
                            src="/assets/hub/shifts.webp"
                            alt="A volunteer's shifts on a phone, with an invite to accept or decline"
                            className="mx-auto w-full max-w-72 sm:absolute sm:right-0 sm:bottom-0 sm:w-[28%] sm:border-white lg:w-[22%]"
                        />
                    </Reveal>
                </div>
            </section>

            <section className="hub-wrap grid gap-10 py-16 lg:grid-cols-2 lg:py-20">
                <div>
                    <HubEyebrow>Sound familiar?</HubEyebrow>
                    <h2 className={cn('mt-4', headline, h2Size)}>
                        Good work.
                        <br />
                        No proof.
                    </h2>
                    <p className="mt-9 max-w-md leading-relaxed text-body">
                        Most groups run volunteers on a chat group, a
                        spreadsheet and memory. It works, until someone asks for
                        proof.
                    </p>
                </div>
                <ol className="space-y-4">
                    {pains.map((pain, i) => (
                        <Reveal as="li" key={pain} delay={i * 0.08}>
                            <div className="flex items-center gap-8 rounded-2xl bg-white px-7 py-6">
                                <span
                                    aria-hidden
                                    className="text-sm font-bold text-sun"
                                >
                                    0{i + 1}
                                </span>
                                <span className="font-display text-xl font-bold">
                                    {pain}
                                </span>
                            </div>
                        </Reveal>
                    ))}
                </ol>
            </section>

            <section className="bg-sand py-16 lg:pt-[4.5rem] lg:pb-44">
                <div className="hub-wrap">
                    <HubEyebrow className="hidden sm:flex">
                        What you get
                    </HubEyebrow>
                    <h2 className={cn('mt-4', headline, h2Size)}>
                        Less admin.
                        <br />
                        More impact.
                    </h2>
                    <ul className="mt-9 grid gap-4 lg:grid-cols-3 lg:gap-6">
                        {gains.map(([title, text], i) => (
                            <Reveal as="li" key={title} delay={i * 0.08}>
                                <div className="h-full rounded-3xl bg-white p-7 lg:min-h-64">
                                    <NumberDot
                                        n={i + 1}
                                        className="hidden sm:grid"
                                    />
                                    <h3 className="font-display text-[1.375rem] font-bold sm:mt-8">
                                        {title}
                                    </h3>
                                    <p className="mt-2 max-w-72 leading-relaxed text-body">
                                        {text}
                                    </p>
                                </div>
                            </Reveal>
                        ))}
                    </ul>
                </div>
            </section>

            <section className="hub-wrap py-16">
                <h2 className={cn(headline, 'text-[clamp(2rem,3.4vw,3rem)]')}>
                    Your team gets order.
                    <br />
                    Volunteers get credit.
                </h2>
                <div className="mt-10 grid gap-6 lg:grid-cols-2">
                    {sides.map((side) => (
                        <Reveal
                            key={side.title}
                            className={cn('rounded-3xl p-9', side.card)}
                        >
                            <h3 className="font-display text-[1.75rem] font-extrabold">
                                {side.title}
                            </h3>
                            <ul className="mt-6 space-y-4 text-[0.95rem]">
                                {side.items.map((item) => (
                                    <li key={item} className="flex gap-3">
                                        <Check
                                            aria-hidden
                                            className={cn(
                                                'size-5 shrink-0',
                                                side.tick,
                                            )}
                                        />
                                        {item}
                                    </li>
                                ))}
                            </ul>
                        </Reveal>
                    ))}
                </div>
            </section>

            <HubCta title={['Bring your team', 'on board.']} />
        </>
    );
}
