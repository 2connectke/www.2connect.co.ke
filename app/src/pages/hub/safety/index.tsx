import { CardGrid, HubCta, HubHero } from '@/components/hub/hub';

const safeguards: [string, string][] = [
    [
        'Guardian permission',
        'Under 18s get no shift until staff have checked a signed letter.',
    ],
    [
        'Seen by few',
        'Letters and private concerns are limited to coordinator and owner.',
    ],
    ['Separate organisations', 'Each organisation sees only its own records.'],
    [
        'Support needs consent',
        '2Connect staff look inside an account only when the owner allows it.',
    ],
    ['Keys encrypted', 'SMS keys are stored encrypted and never shown again.'],
    [
        'No money held',
        'The system records requests and payments. It sends no money.',
    ],
];

export default function Safety() {
    return (
        <>
            <HubHero
                label="Safety and data"
                title={['Handled with care.', 'Especially the young.']}
                intro="What the system does to protect the people in it."
            />
            <section className="bg-sand py-16">
                <div className="hub-wrap">
                    <h2 className="sr-only">Safeguards</h2>
                    <CardGrid cards={safeguards} />
                </div>
            </section>
            <HubCta title={['Questions about', 'your data?']} />
        </>
    );
}
