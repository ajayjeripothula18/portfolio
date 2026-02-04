'use client';

import Script from 'next/script';
import { useEffect, useState } from 'react';

export default function GoogleAnalytics() {
    const [consentGiven, setConsentGiven] = useState(false);

    useEffect(() => {
        // Check local storage for consent
        const consent = localStorage.getItem('cookie-consent');
        if (consent === 'true') {
            setConsentGiven(true);
        }

        // Optional: Listen for storage events if consent changes in another tab/component
        // or add a custom event listener if CookieConsent triggers one
        const checkConsent = () => {
            const updatedConsent = localStorage.getItem('cookie-consent');
            if (updatedConsent === 'true') {
                setConsentGiven(true);
            }
        };

        window.addEventListener('storage', checkConsent);
        // Poll briefly to catch immediate changes from the CookieConsent component 
        // (since it writes to localStorage but might not trigger storage event on same tab)
        const interval = setInterval(checkConsent, 1000);

        return () => {
            window.removeEventListener('storage', checkConsent);
            clearInterval(interval);
        };

    }, []);

    if (!consentGiven || !process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID) return null;

    return (
        <>
            <Script
                strategy="afterInteractive"
                src={`https://www.googletagmanager.com/gtag/js?id=${process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID}`}
            />
            <Script
                id="google-analytics"
                strategy="afterInteractive"
                dangerouslySetInnerHTML={{
                    __html: `
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', '${process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID}', {
              page_path: window.location.pathname,
              anonymize_ip: true
            });
          `,
                }}
            />
        </>
    );
}
