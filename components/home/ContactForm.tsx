"use client";

import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { FaPaperPlane, FaCheckCircle, FaExclamationCircle, FaSpinner } from "react-icons/fa";
import { trackContactSubmit } from "@/lib/analytics";

const formSchema = z.object({
    name: z.string().min(2, { message: "Name must be at least 2 characters." }),
    email: z.string().email({ message: "Please enter a valid email address." }),
    subject: z.string().optional(),
    message: z.string().min(10, { message: "Message must be at least 10 characters." }),
});

type FormData = z.infer<typeof formSchema>;

export default function ContactForm() {
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [success, setSuccess] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const {
        register,
        handleSubmit,
        reset,
        formState: { errors },
    } = useForm<FormData>({
        resolver: zodResolver(formSchema),
    });

    const onSubmit = async (data: FormData) => {
        setIsSubmitting(true);
        setError(null);
        setSuccess(false);

        try {
            const response = await fetch("/api/contact", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(data),
            });

            const responseData = await response.json();

            if (!response.ok) {
                throw new Error(responseData.error || "Failed to send message");
            }

            setSuccess(true);
            trackContactSubmit();
            reset();
        } catch (err) {
            setError(err instanceof Error ? err.message : "Failed to send message. Please try again or email me directly.");
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="w-full max-w-lg mx-auto bg-card border border-border rounded-xl p-6 shadow-sm">
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                {/* Name Input */}
                <div className="space-y-1">
                    <label htmlFor="name" className="text-sm font-medium text-foreground">
                        Name
                    </label>
                    <input
                        id="name"
                        {...register("name")}
                        className={`w-full px-4 py-2 rounded-md bg-background border ${errors.name ? "border-destructive text-destructive" : "border-input"
                            } focus:outline-none focus:ring-2 focus:ring-primary/50 transition-colors`}
                        placeholder="Your Name"
                    />
                    {errors.name && (
                        <p className="text-xs text-destructive mt-1">{errors.name.message}</p>
                    )}
                </div>

                {/* Email Input */}
                <div className="space-y-1">
                    <label htmlFor="email" className="text-sm font-medium text-foreground">
                        Email
                    </label>
                    <input
                        id="email"
                        type="email"
                        {...register("email")}
                        className={`w-full px-4 py-2 rounded-md bg-background border ${errors.email ? "border-destructive text-destructive" : "border-input"
                            } focus:outline-none focus:ring-2 focus:ring-primary/50 transition-colors`}
                        placeholder="your@email.com"
                    />
                    {errors.email && (
                        <p className="text-xs text-destructive mt-1">{errors.email.message}</p>
                    )}
                </div>

                {/* Subject Input */}
                <div className="space-y-1">
                    <label htmlFor="subject" className="text-sm font-medium text-foreground">
                        Subject <span className="text-muted-foreground text-xs font-normal">(Optional)</span>
                    </label>
                    <input
                        id="subject"
                        {...register("subject")}
                        className="w-full px-4 py-2 rounded-md bg-background border border-input focus:outline-none focus:ring-2 focus:ring-primary/50 transition-colors"
                        placeholder="Project Inquiry"
                    />
                </div>

                {/* Message Input */}
                <div className="space-y-1">
                    <label htmlFor="message" className="text-sm font-medium text-foreground">
                        Message
                    </label>
                    <textarea
                        id="message"
                        {...register("message")}
                        rows={5}
                        className={`w-full px-4 py-2 rounded-md bg-background border ${errors.message ? "border-destructive text-destructive" : "border-input"
                            } focus:outline-none focus:ring-2 focus:ring-primary/50 transition-colors resize-none`}
                        placeholder="How can I help you?"
                    />
                    {errors.message && (
                        <p className="text-xs text-destructive mt-1">{errors.message.message}</p>
                    )}
                </div>

                {/* Status Messages */}
                {success && (
                    <div className="flex items-center gap-2 p-3 bg-green-500/10 text-green-600 rounded-md text-sm">
                        <FaCheckCircle />
                        <span>Message sent successfully! I&apos;ll get back to you soon.</span>
                    </div>
                )}
                {error && (
                    <div className="flex flex-col gap-1 p-3 bg-destructive/10 text-destructive rounded-md text-sm">
                        <div className="flex items-center gap-2">
                            <FaExclamationCircle />
                            <span>{error}</span>
                        </div>
                        <a href="mailto:ajayjeripothula705@gmail.com" className="text-xs underline ml-6 hover:text-destructive/80">
                            Email ajayjeripothula705@gmail.com directly
                        </a>
                    </div>
                )}

                {/* Submit Button */}
                <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full flex items-center justify-center gap-2 bg-primary text-primary-foreground py-2.5 rounded-md font-medium hover:bg-primary/90 disabled:opacity-70 disabled:cursor-not-allowed transition-all"
                >
                    {isSubmitting ? (
                        <>
                            <FaSpinner className="animate-spin" />
                            Sending...
                        </>
                    ) : (
                        <>
                            <FaPaperPlane size={14} />
                            Send Message
                        </>
                    )}
                </button>
            </form>
        </div>
    );
}
