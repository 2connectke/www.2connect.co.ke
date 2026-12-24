import { SocialGlyph } from '@/components/site/social-icons';
import { contact } from '@/data/site';
import { pageNameFor, useUrl } from '@/lib/router';
import type { PageName } from '@/lib/router';
import { whatsappUrl } from '@/lib/whatsapp';

// What the visitor's first message says, by the page they are on.
const messages: Record<Exclude<PageName, 'brand'>, string> = {
    home: 'Hi 2Connect, I found your website and would like to know how I can get involved.',
    about: 'Hi 2Connect, I have been reading about your story and mission, and I would like to know more about who you are and how I can be part of it.',
    services:
        'Hi 2Connect, I have been looking at what you do and I would like help choosing the right programme for me.',
    volunteerMatching:
        'Hi 2Connect, I would like to volunteer. Can you help me find work that fits my skills and free time?',
    volunteerManagement:
        'Hi 2Connect, our organisation needs help managing volunteers. Can we talk about how you can support us?',
    events: 'Hi 2Connect, I am interested in your events. What is coming up and how do I join?',
    gallery:
        'Hi 2Connect, I have seen your photos and would like to join the next activity.',
    articles:
        'Hi 2Connect, I have been reading your articles and have a question.',
    contact:
        'Hi 2Connect, I have a question and would like to talk to someone.',
};

/** Floating button that starts a WhatsApp chat with 2Connect. */
const WhatsAppChat = () => {
    const path = useUrl().split('?')[0];
    const name = pageNameFor(path);
    const message = path.startsWith('/articles/')
        ? `Hi 2Connect, I have been reading this article and have a question: ${window.location.origin}${path}`
        : messages[name && name !== 'brand' ? name : 'home'];

    return (
        <a
            href={whatsappUrl(message, contact.phone)}
            target="_blank"
            rel="noreferrer"
            aria-label="Chat with 2Connect on WhatsApp"
            title="Chat with us on WhatsApp"
            className="fixed right-4 bottom-4 z-40 grid size-14 place-items-center rounded-full bg-[#25D366] text-white shadow-[0_15px_35px_-10px_rgba(11,18,54,0.55)] transition-transform duration-500 ease-out-expo hover:-translate-y-1 sm:right-6 sm:bottom-6"
        >
            <SocialGlyph network="whatsapp" className="size-7" />
        </a>
    );
};

export default WhatsAppChat;
