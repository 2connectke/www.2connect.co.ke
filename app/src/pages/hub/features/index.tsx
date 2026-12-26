import { CardGrid, HubCta, HubHero } from '@/components/hub/hub';

const features: [string, string][] = [
    [
        'Volunteer records',
        'Skills, availability, documents and history in one searchable place.',
    ],
    ['Scheduling', 'Shifts, rosters, waiting lists and clash warnings.'],
    ['Replacements', 'Suggested stand-ins when someone cannot make it.'],
    ['Messages', 'Reminders and announcements by app, SMS or email.'],
    [
        'Check-in and sign-off',
        'Check in by app or SMS. Supervisors confirm the hours.',
    ],
    [
        'Under-18 safeguards',
        'No shift until the guardian letter has been checked.',
    ],
    [
        'Refunds and stipends',
        'Requests and approvals. You pay from your own accounts.',
    ],
    ['Certificates', 'Each with a link anyone can use to check it is real.'],
    ['Reports', 'Hours, turnout and payments, ready to export for donors.'],
    [
        'Team roles',
        'Coordinators, supervisors and finance each get their own view.',
    ],
    [
        'SMS for basic phones',
        'Connect your Africa’s Talking account. We help you set it up.',
    ],
    ['Training and support', 'Sessions for your staff, remote or on site.'],
];

export default function Features() {
    return (
        <>
            <HubHero
                label="Features"
                title={['Everything a', 'programme needs.']}
                intro="Switch on what you use. Ask for what is missing."
            />
            <section className="bg-sand py-14">
                <div className="hub-wrap">
                    <h2 className="sr-only">All features</h2>
                    <CardGrid cards={features} />
                </div>
            </section>
            <HubCta title={['Need something', 'we do not have?']} />
        </>
    );
}
