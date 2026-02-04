"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { personalData } from "@/data";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { trackResumeDownload, trackExternalLink } from "@/lib/analytics";
import { motion, AnimatePresence } from "framer-motion";
import { RemoveScroll } from "react-remove-scroll";
import { HiMenu, HiX } from "react-icons/hi";
import clsx from "clsx";

const navLinks = [
    { name: "About", href: "#about" },
    { name: "Experience", href: "#experience" },
    { name: "Projects", href: "#projects" },
    { name: "Skills", href: "#skills" },
    { name: "Research", href: "#research" },
    { name: "Contact", href: "#contact" },
];

export function Navbar() {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [activeSection, setActiveSection] = useState("");

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };

        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    // Basic implementation of Intersection Observer for active link
    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        setActiveSection(entry.target.id);
                    }
                });
            },
            { rootMargin: "-50% 0px -50% 0px" }
        );

        navLinks.forEach((link) => {
            const element = document.querySelector(link.href);
            if (element) observer.observe(element);
        });

        return () => observer.disconnect();
    }, []);

    return (
        <header
            className={clsx(
                "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
                isScrolled
                    ? "bg-background/80 backdrop-blur-md shadow-sm border-b"
                    : "bg-transparent"
            )}
        >
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-16 md:h-20">
                    {/* Logo */}
                    <Link href="/" className="text-xl font-bold font-mono tracking-tighter">
                        &lt;AJ /&gt;
                    </Link>

                    {/* Desktop Nav */}
                    <nav className="hidden md:flex items-center gap-8">
                        {navLinks.map((link) => (
                            <Link
                                key={link.name}
                                href={link.href}
                                className={clsx(
                                    "text-sm font-medium transition-colors hover:text-primary",
                                    activeSection === link.href.substring(1)
                                        ? "text-primary"
                                        : "text-muted-foreground"
                                )}
                            >
                                {link.name}
                            </Link>
                        ))}
                        <div className="flex items-center gap-4 ml-4 border-l pl-4">
                            <ThemeToggle />
                            <a
                                href={personalData.resumeUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                onClick={() => trackResumeDownload()}
                                className="px-4 py-2 text-sm font-medium border border-input bg-background hover:bg-accent hover:text-accent-foreground rounded-md transition-colors"
                            >
                                Download Resume
                            </a>
                            <a
                                href="#contact"
                                className="px-4 py-2 text-sm font-medium bg-primary text-primary-foreground rounded-md hover:bg-primary/90 transition-colors"
                            >
                                Contact Me
                            </a>
                        </div>
                    </nav>

                    {/* Mobile Toggle */}
                    <div className="flex md:hidden items-center gap-4">
                        <ThemeToggle />
                        <button
                            onClick={() => setIsMobileMenuOpen(true)}
                            className="p-2 text-foreground"
                            aria-label="Open menu"
                        >
                            <HiMenu size={24} />
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Menu Overlay */}
            <AnimatePresence>
                {isMobileMenuOpen && (
                    <RemoveScroll>
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm md:hidden"
                            onClick={() => setIsMobileMenuOpen(false)}
                        >
                            <motion.div
                                initial={{ x: "100%" }}
                                animate={{ x: 0 }}
                                exit={{ x: "100%" }}
                                transition={{ type: "spring", damping: 25, stiffness: 200 }}
                                className="absolute right-0 top-0 bottom-0 w-[75%] max-w-sm bg-background border-l shadow-xl p-6"
                                onClick={(e) => e.stopPropagation()}
                            >
                                <div className="flex items-center justify-between mb-8">
                                    <span className="font-bold text-lg font-mono">&lt;AJ /&gt;</span>
                                    <button
                                        onClick={() => setIsMobileMenuOpen(false)}
                                        className="p-2 text-muted-foreground hover:text-foreground"
                                        aria-label="Close menu"
                                    >
                                        <HiX size={24} />
                                    </button>
                                </div>

                                <nav className="flex flex-col gap-6">
                                    {navLinks.map((link) => (
                                        <Link
                                            key={link.name}
                                            href={link.href}
                                            className={clsx(
                                                "text-lg font-medium transition-colors",
                                                activeSection === link.href.substring(1)
                                                    ? "text-primary"
                                                    : "text-muted-foreground"
                                            )}
                                            onClick={() => setIsMobileMenuOpen(false)}
                                        >
                                            {link.name}
                                        </Link>
                                    ))}
                                    <hr className="my-2" />
                                    <a
                                        href={personalData.resumeUrl}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="w-full text-center py-3 border border-input bg-background hover:bg-accent hover:text-accent-foreground rounded-md font-medium"
                                        onClick={() => {
                                            trackResumeDownload();
                                            setIsMobileMenuOpen(false);
                                        }}
                                    >
                                        Download Resume
                                    </a>
                                    <a
                                        href="#contact"
                                        className="w-full text-center py-3 bg-primary text-primary-foreground rounded-md font-medium"
                                        onClick={() => setIsMobileMenuOpen(false)}
                                    >
                                        Contact Me
                                    </a>

                                    <div className="mt-8">
                                        <p className="text-xs text-muted-foreground uppercase mb-4">Socials</p>
                                        <div className="flex gap-4">
                                            <a
                                                href={personalData.socials.github}
                                                target="_blank"
                                                rel="noreferrer"
                                                className="text-muted-foreground hover:text-foreground"
                                                onClick={() => trackExternalLink(personalData.socials.github)}
                                            >
                                                GitHub
                                            </a>
                                            <a
                                                href={personalData.socials.linkedin}
                                                target="_blank"
                                                rel="noreferrer"
                                                className="text-muted-foreground hover:text-foreground"
                                                onClick={() => trackExternalLink(personalData.socials.linkedin)}
                                            >
                                                LinkedIn
                                            </a>
                                        </div>
                                    </div>
                                </nav>
                            </motion.div>
                        </motion.div>
                    </RemoveScroll>
                )}
            </AnimatePresence>
        </header>
    );
}
