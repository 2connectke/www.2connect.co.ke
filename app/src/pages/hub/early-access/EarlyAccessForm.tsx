import { ArrowUpRight } from 'lucide-react';
import { useState } from 'react';
import type { SubmitEvent } from 'react';
import { contact } from '@/data/site';
import Turnstile, {
    TURNSTILE_SITE_KEY,
} from '@/pages/contact/partials/Turnstile';

const fields = [
    {
        name: 'name',
        label: 'Your name',
        placeholder: 'Sample Person',
        autoComplete: 'name',
        maxLength: 120,
        required: true,
    },
    {
        name: 'organization',
        label: 'Organisation',
        placeholder: 'Sample organisation',
        autoComplete: 'organization',
        maxLength: 160,
        required: true,
    },
    {
        name: 'email',
        label: 'Work email',
        placeholder: 'you@example.org',
        autoComplete: 'email',
        type: 'email',
        maxLength: 254,
        required: true,
    },
    {
        name: 'phone',
        label: 'Phone',
        placeholder: '0700 000 000',
        autoComplete: 'tel',
        type: 'tel',
        maxLength: 40,
    },
    {
        name: 'volunteers',
        label: 'How many volunteers?',
        placeholder: 'About 50',
        maxLength: 60,
    },
];

const needs = ['Scheduling', 'Attendance', 'Reports', 'SMS'];

export default function EarlyAccessForm() {
    const [status, setStatus] = useState<'idle' | 'sending' | 'sent'>('idle');
    const [error, setError] = useState('');
    const [token, setToken] = useState<string | null>(null);
    const [reset, setReset] = useState(0);

    const submit = async (event: SubmitEvent<HTMLFormElement>) => {
        event.preventDefault();
        setError('');

        if (TURNSTILE_SITE_KEY && !token) {
            setError(
                'Just a second, we are checking you are not a bot. Try again in a moment.',
            );

            return;
        }

        const data = new FormData(event.currentTarget);
        setStatus('sending');

        try {
            const response = await fetch('/api/contact', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    formType: 'hub',
                    name: data.get('name'),
                    organization: data.get('organization'),
                    email: data.get('email'),
                    phone: data.get('phone'),
                    message: `2Connect Hub early access request.\nVolunteers: ${data.get('volunteers') || 'not said'}\nNeeds most: ${data.get('need')}`,
                    consent: data.get('consent') === 'on',
                    website: data.get('website'),
                    turnstileToken: token,
                }),
            });
            const result = (await response.json().catch(() => ({}))) as {
                error?: string;
            };

            if (!response.ok) {
                throw new Error(result.error);
            }

            setStatus('sent');
        } catch (err) {
            setError(
                (err instanceof Error && err.message) ||
                    `We could not send your request. Please check your connection, or email us at ${contact.email}.`,
            );
            // Tokens are single use, so fetch a new one for the retry.
            setReset((n) => n + 1);
            setStatus('idle');
        }
    };

    const card = 'rounded-[1.75rem] border border-line bg-white p-6 sm:p-10';

    if (status === 'sent') {
        return (
            <div className={card} role="status">
                <h2 className="font-display text-3xl font-bold">
                    Request received.
                </h2>
                <p className="mt-4 leading-relaxed text-body">
                    Asante! We read every request and will be in touch within
                    one working day.
                </p>
            </div>
        );
    }

    return (
        <form onSubmit={submit} className={card}>
            <div className="space-y-5">
                {fields.map(({ label, ...input }) => (
                    <label key={input.name} className="block">
                        <span className="text-sm font-bold">{label}</span>
                        <input
                            {...input}
                            className="mt-1.5 block w-full rounded-xl border border-line bg-paper px-4 py-3 placeholder:text-body/60 focus:border-azure focus:ring-4 focus:ring-azure/20 focus:outline-none"
                        />
                    </label>
                ))}
            </div>

            <fieldset className="mt-5">
                <legend className="mb-2 text-sm font-bold">
                    What do you need most?
                </legend>
                <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                    {needs.map((need, i) => (
                        <label
                            key={need}
                            className="cursor-pointer rounded-full border border-line py-2.5 text-center text-sm font-bold has-[:checked]:border-azure has-[:checked]:bg-azure-soft has-[:checked]:text-azure-deep has-[:focus-visible]:ring-4 has-[:focus-visible]:ring-azure/30"
                        >
                            <input
                                type="radio"
                                name="need"
                                value={need}
                                defaultChecked={i === 0}
                                className="sr-only"
                            />
                            {need}
                        </label>
                    ))}
                </div>
            </fieldset>

            <label className="mt-7 flex items-center gap-3 text-sm">
                <input
                    type="checkbox"
                    name="consent"
                    required
                    className="size-5 shrink-0 accent-navy"
                />
                2Connect may contact me about this request
            </label>

            {/* Honeypot: hidden from people, tempting to bots. */}
            <input
                type="text"
                name="website"
                tabIndex={-1}
                autoComplete="off"
                aria-hidden
                className="sr-only"
            />

            {TURNSTILE_SITE_KEY && (
                <div className="mt-5">
                    <Turnstile
                        siteKey={TURNSTILE_SITE_KEY}
                        onToken={setToken}
                        resetSignal={reset}
                    />
                </div>
            )}

            {error && (
                <p
                    role="alert"
                    className="mt-5 rounded-2xl bg-sun-soft px-5 py-4 text-sm"
                >
                    {error}
                </p>
            )}

            <button
                type="submit"
                disabled={status === 'sending'}
                className="mt-8 flex w-full cursor-pointer items-center justify-between rounded-full bg-navy py-1.5 pr-1.5 pl-6 font-semibold text-white hover:bg-ink disabled:cursor-wait disabled:opacity-70"
            >
                {status === 'sending' ? 'Sending' : 'Send request'}
                <span className="grid size-10 place-items-center rounded-full bg-sun text-ink">
                    <ArrowUpRight aria-hidden size={18} />
                </span>
            </button>
        </form>
    );
}
