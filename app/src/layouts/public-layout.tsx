import { MotionConfig } from 'framer-motion';
import * as React from 'react';
import Footer from '@/components/footer';
import HubFooter from '@/components/hub/hub-footer';
import Navbar from '@/components/navbar';
import SmoothScroll from '@/components/site/smooth-scroll';
import WhatsAppChat from '@/components/site/whatsapp-chat';
import { isHubUrl, useUrl } from '@/lib/router';

export default function PublicLayout({
    children,
    footer = true,
}: {
    children: React.ReactNode;
    footer?: boolean;
}) {
    // 2Connect Hub (the product) has its own menu and footer.
    const isHub = isHubUrl(useUrl());
    // Advertises the Hub on the public pages of the main site.
    const banner = footer && !isHub;

    return (
        <MotionConfig reducedMotion="user">
            <SmoothScroll />
            <div className="min-h-screen overflow-x-clip bg-paper font-sans text-ink antialiased">
                <Navbar banner={banner} />
                <main className={banner ? 'pt-12' : undefined}>{children}</main>
                {footer && (isHub ? <HubFooter /> : <Footer />)}
                {footer && !isHub && <WhatsAppChat />}
            </div>
        </MotionConfig>
    );
}
