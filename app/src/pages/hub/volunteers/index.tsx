import {
    CardGrid,
    h1Size,
    headline,
    HubCta,
    HubEyebrow,
    Phone,
} from '@/components/hub/hub';
import ButtonLink from '@/components/site/button-link';
import { RevealLines } from '@/components/site/reveal';
import { cn } from '@/lib/utils';

const perks: [string, string][] = [
    [
        'Accept or decline',
        'See what you are invited to and answer in one tap or one SMS.',
    ],
    [
        'Claim what you are owed',
        'Ask for a refund or stipend and see where it stands.',
    ],
    [
        'Take your proof',
        'Download certificates and share a link to your verified hours.',
    ],
];

export default function Volunteers() {
    return (
        <>
            <section className="hub-wrap grid items-center gap-12 pt-32 pb-16 lg:grid-cols-2 lg:pt-36">
                <div>
                    <HubEyebrow>For volunteers</HubEyebrow>
                    <RevealLines
                        as="h1"
                        immediate
                        lines={[
                            'Your time,',
                            <span className="text-sun">on record.</span>,
                        ]}
                        className={cn('mt-5', headline, h1Size)}
                    />
                    <p className="mt-6 max-w-md text-lg leading-relaxed text-body">
                        Find shifts near you, check in, and keep a record of
                        every hour you gave. No smartphone? SMS works too.
                    </p>
                    <ButtonLink
                        href="/contact"
                        variant="navy"
                        className="mt-10"
                    >
                        Join your organisation
                    </ButtonLink>
                    <p className="mt-5 text-sm text-body">
                        You join through an organisation, one at a time.
                    </p>
                </div>
                <div className="mx-auto flex w-full max-w-[35rem] items-start gap-4 lg:mr-0">
                    <Phone
                        src="/assets/hub/shifts.webp"
                        alt="A volunteer's shifts, with an invite to accept or decline"
                        className="w-1/2"
                    />
                    <Phone
                        src="/assets/hub/checkin.webp"
                        alt="Check-in screen with the day's tasks"
                        className="mt-12 w-1/2"
                    />
                </div>
            </section>
            <section className="bg-sand py-16">
                <div className="hub-wrap">
                    <h2 className="sr-only">What you can do</h2>
                    <CardGrid cards={perks} />
                </div>
            </section>
            <HubCta title={['Ask your group', 'to join.']} />
        </>
    );
}
