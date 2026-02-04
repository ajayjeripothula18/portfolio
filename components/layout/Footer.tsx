"use client";

import Link from "next/link";
import { personalData } from "@/data";
import { FaGithub, FaLinkedin, FaEnvelope, FaArrowUp } from "react-icons/fa";

export function Footer() {
    const scrollToTop = () => {
        window.scrollTo({
            top: 0,
            behavior: "smooth",
        });
    };

    return (
        <footer className="bg-muted/30 border-t py-12 md:py-16 relative">
            <div className="container mx-auto px-4 text-center">
                <h2 className="text-2xl font-bold font-mono mb-6">&lt;AJ /&gt;</h2>

                <div className="flex justify-center gap-6 mb-8">
                    <a
                        href={`mailto:${personalData.email}`}
                        className="text-muted-foreground hover:text-primary transition-colors hover:scale-110 transform duration-200"
                        aria-label="Email"
                    >
                        <FaEnvelope size={24} />
                    </a>
                    <a
                        href={personalData.socials.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-muted-foreground hover:text-primary transition-colors hover:scale-110 transform duration-200"
                        aria-label="GitHub"
                    >
                        <FaGithub size={24} />
                    </a>
                    <a
                        href={personalData.socials.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-muted-foreground hover:text-primary transition-colors hover:scale-110 transform duration-200"
                        aria-label="LinkedIn"
                    >
                        <FaLinkedin size={24} />
                    </a>
                </div>

                <nav className="flex flex-wrap justify-center gap-6 md:gap-8 mb-8 text-sm text-muted-foreground">
                    <Link href="#about" className="hover:text-foreground transition-colors">About</Link>
                    <Link href="#experience" className="hover:text-foreground transition-colors">Experience</Link>
                    <Link href="#skills" className="hover:text-foreground transition-colors">Skills</Link>
                    <Link href="#projects" className="hover:text-foreground transition-colors">Projects</Link>
                    <Link href="#research" className="hover:text-foreground transition-colors">Research</Link>
                    <Link href="#contact" className="hover:text-foreground transition-colors">Contact</Link>
                </nav>

                <p className="text-sm text-muted-foreground mb-4">
                    &copy; {new Date().getFullYear()} {personalData.name}. All rights reserved.
                </p>

                <button
                    onClick={scrollToTop}
                    className="fixed bottom-8 right-8 p-3 rounded-full bg-primary text-primary-foreground shadow-lg hover:bg-primary/90 transition-all z-50 md:static md:inline-flex md:p-2 md:rounded-md md:ml-4 md:mb-0"
                    aria-label="Back to top"
                >
                    <FaArrowUp />
                </button>
            </div>
        </footer>
    );
}
