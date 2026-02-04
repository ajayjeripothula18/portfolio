"use client";

import React, { useEffect, useState } from "react";
import { FaCookieBite } from "react-icons/fa";

export default function CookieConsent() {
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const consent = localStorage.getItem("cookie-consent");
        if (consent === null) {
            setIsVisible(true); // Only show if no choice has been made
        }
    }, []);

    const handleAccept = () => {
        localStorage.setItem("cookie-consent", "true");
        setIsVisible(false);
        // Here you would trigger GA initialization if this were implemented
    };

    const handleDecline = () => {
        localStorage.setItem("cookie-consent", "false");
        setIsVisible(false);
    };

    if (!isVisible) return null;

    return (
        <div className="fixed bottom-0 left-0 right-0 z-50 p-4 bg-background border-t border-border shadow-2xl animate-in slide-in-from-bottom-full duration-500">
            <div className="container mx-auto max-w-6xl flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="flex items-start sm:items-center gap-3">
                    <div className="p-2 bg-muted rounded-full text-primary mt-1 sm:mt-0">
                        <FaCookieBite size={20} />
                    </div>
                    <div className="text-sm text-foreground/80">
                        <p className="font-medium text-foreground">We use cookies</p>
                        <p>
                            We use cookies to improve your experience and analyze site traffic. {" "}
                            <span className="opacity-70">
                                (Actually, this is just a demo for the portfolio contact spec.)
                            </span>
                        </p>
                    </div>
                </div>
                <div className="flex items-center gap-3 w-full sm:w-auto">
                    <button
                        onClick={handleDecline}
                        className="flex-1 sm:flex-none px-4 py-2 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
                    >
                        Decline
                    </button>
                    <button
                        onClick={handleAccept}
                        className="flex-1 sm:flex-none px-6 py-2 text-sm font-medium bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors shadow-sm"
                    >
                        Accept
                    </button>
                </div>
            </div>
        </div>
    );
}
