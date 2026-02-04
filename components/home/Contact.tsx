"use client";

import React from "react";
import ContactForm from "./ContactForm";
import { personalData } from "@/data/personal";
import { trackExternalLink } from "@/lib/analytics";
import { FaEnvelope, FaMapMarkerAlt, FaGithub, FaLinkedin, FaTwitter } from "react-icons/fa";

export default function Contact() {
    return (
        <section id="contact" className="py-20 lg:py-32 relative overflow-hidden">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col lg:flex-row gap-12 lg:gap-20">

                    {/* Contact Info (Left Column) */}
                    <div className="lg:w-5/12 space-y-8" data-aos="fade-right">
                        <div>
                            <h2 className="text-3xl lg:text-4xl font-bold tracking-tight mb-4">
                                Get in <span className="text-primary">Touch</span>
                            </h2>
                            <p className="text-lg text-muted-foreground leading-relaxed">
                                I&apos;m currently looking for new opportunities as a Technical Team Lead or Senior Backend Engineer.
                                Whether you have a question or just want to say hi, my inbox is always open!
                            </p>
                        </div>

                        <div className="space-y-6">
                            <div className="flex items-start gap-4">
                                <div className="p-3 bg-secondary/50 rounded-lg text-primary">
                                    <FaEnvelope size={20} />
                                </div>
                                <div>
                                    <h3 className="font-semibold text-foreground">Email</h3>
                                    <a
                                        href={`mailto:${personalData.email}`}
                                        className="text-muted-foreground hover:text-primary transition-colors"
                                        onClick={() => trackExternalLink(`mailto:${personalData.email}`)}
                                    >
                                        {personalData.email}
                                    </a>
                                </div>
                            </div>

                            <div className="flex items-start gap-4">
                                <div className="p-3 bg-secondary/50 rounded-lg text-primary">
                                    <FaMapMarkerAlt size={20} />
                                </div>
                                <div>
                                    <h3 className="font-semibold text-foreground">Location</h3>
                                    <p className="text-muted-foreground">{personalData.location}</p>
                                </div>
                            </div>
                        </div>

                        <div className="pt-6 border-t border-border">
                            <h3 className="font-semibold mb-4 text-foreground">Connect with me</h3>
                            <div className="flex gap-4">
                                <a
                                    href={personalData.socials.github}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="p-3 bg-background border border-border rounded-lg text-muted-foreground hover:text-foreground hover:border-primary transition-all hover:-translate-y-1"
                                    aria-label="GitHub"
                                    onClick={() => trackExternalLink(personalData.socials.github)}
                                >
                                    <FaGithub size={22} />
                                </a>
                                <a
                                    href={personalData.socials.linkedin}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="p-3 bg-background border border-border rounded-lg text-muted-foreground hover:text-foreground hover:border-primary transition-all hover:-translate-y-1"
                                    aria-label="LinkedIn"
                                    onClick={() => trackExternalLink(personalData.socials.linkedin)}
                                >
                                    <FaLinkedin size={22} />
                                </a>
                                {personalData.socials.twitter && (
                                    <a
                                        href={personalData.socials.twitter}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="p-3 bg-background border border-border rounded-lg text-muted-foreground hover:text-foreground hover:border-primary transition-all hover:-translate-y-1"
                                        aria-label="Twitter"
                                        onClick={() => trackExternalLink(personalData.socials.twitter!)}
                                    >
                                        <FaTwitter size={22} />
                                    </a>
                                )}
                            </div>
                        </div>
                    </div>

                    {/* Contact Form (Right Column) */}
                    <div className="lg:w-7/12" data-aos="fade-left">
                        <ContactForm />
                    </div>

                </div>
            </div>
        </section>
    );
}
