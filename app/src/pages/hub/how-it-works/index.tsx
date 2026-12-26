import { HubCta, HubHero, NumberDot } from '@/components/hub/hub';
import { Reveal } from '@/components/site/reveal';
import { cn } from '@/lib/utils';

const steps = [
    {
        stage: 'Discover',
        title: 'Publish what you need.',
        text: 'Post opportunities and shifts. Volunteers apply by app or join by SMS.',
    },
    {
        stage: 'Prepare',
        title: 'Get them ready.',
        text: 'Orientation, code of conduct and, for under 18s, a signed guardian letter checked by staff.',
    },
    {
        stage: 'Serve',
        title: 'Run the day.',
        text: 'Roster, check-in, tasks and supervision. Someone drops out? Invite a stand-in.',
        image: {
            src: '/assets/hub/replacements.webp',
            alt: 'Replacements screen listing standby volunteers to invite when someone drops out',
        },
    },
    {
        stage: 'Reflect',
        title: 'Hear what happened.',
        text: 'Feedback, private concerns and incidents, each followed until it is closed.',
    },
    {
        stage: 'Grow',
        title: 'Show what was done.',
        text: 'Verified hours, certificates and reports for volunteers, boards and donors.',
        image: {
            src: '/assets/hub/reports.webp',
            alt: 'Reports screen with hours served, turnout and a summary for funders',
        },
    },
];

export default function HowItWorks() {
    return (
        <>
            <HubHero
                label="How it works"
                title={['Five steps.', 'Every one on record.']}
                intro="The 2Connect journey, from first hello to a record volunteers can show."
            />
            <ol>
                {steps.map((step, i) => (
                    <li
                        key={step.stage}
                        className={cn(i % 2 === 1 && 'bg-sand')}
                    >
                        <Reveal className="hub-wrap grid items-center gap-8 py-12 lg:grid-cols-2">
                            <div className="flex gap-5 self-start sm:gap-8">
                                <NumberDot
                                    n={i + 1}
                                    tone={[1, 2, 1, 2, 3][i]}
                                    className="size-14"
                                />
                                <div>
                                    <p className="text-sm font-bold text-azure-deep uppercase">
                                        {step.stage}
                                    </p>
                                    <h2 className="mt-2 font-display text-[clamp(1.75rem,2.5vw,2.25rem)] font-extrabold tracking-[-0.02em]">
                                        {step.title}
                                    </h2>
                                    <p className="mt-3 max-w-sm leading-relaxed text-body">
                                        {step.text}
                                    </p>
                                </div>
                            </div>
                            {step.image && (
                                <img
                                    {...step.image}
                                    width={1440}
                                    height={900}
                                    loading="lazy"
                                    className="h-auto w-full rounded-2xl lg:max-w-[36rem] lg:justify-self-end"
                                />
                            )}
                        </Reveal>
                    </li>
                ))}
            </ol>
            <HubCta title={['Start with', 'your next event.']} />
        </>
    );
}
