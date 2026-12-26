import { h1Size, headline, HubEyebrow } from '@/components/hub/hub';
import { RevealLines } from '@/components/site/reveal';
import { cn } from '@/lib/utils';
import EarlyAccessForm from './EarlyAccessForm';

export default function EarlyAccess() {
    return (
        <section className="hub-wrap grid items-start gap-12 pt-32 pb-16 lg:grid-cols-2 lg:pt-36">
            <div className="lg:pt-4">
                <HubEyebrow>Get early access</HubEyebrow>
                <RevealLines
                    as="h1"
                    immediate
                    lines={[
                        'Tell us about',
                        <span className="text-sun">your team.</span>,
                    ]}
                    className={cn('mt-5', headline, h1Size, 'lg:text-6xl')}
                />
                <p className="mt-8 max-w-sm text-lg leading-relaxed text-body">
                    We are opening to partner organisations first. We read every
                    request and set you up ourselves.
                </p>
                <img
                    src="/assets/hub/roster.webp"
                    alt="Weekly roster in 2Connect Hub"
                    width={2160}
                    height={1350}
                    className="mt-12 hidden h-auto w-full max-w-[31rem] rounded-2xl lg:block"
                />
            </div>
            <EarlyAccessForm />
        </section>
    );
}
