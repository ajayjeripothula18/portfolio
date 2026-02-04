"use client";

import { Project } from "@/data/projects";
import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useCallback } from "react";
import { trackProjectView, trackExternalLink } from "@/lib/analytics";
import { RemoveScroll } from "react-remove-scroll";
import Image from "next/image";
import { FaTimes, FaExternalLinkAlt, FaGithub, FaCheck, FaCodeBranch } from "react-icons/fa";
import { getTechIcon } from "./techIcons";

interface ProjectModalProps {
    project: Project | null;
    isOpen: boolean;
    onClose: () => void;
}

export const ProjectModal = ({ project, isOpen, onClose }: ProjectModalProps) => {
    const handleEscape = useCallback((e: KeyboardEvent) => {
        if (e.key === "Escape") onClose();
    }, [onClose]);

    useEffect(() => {
        if (isOpen) {
            document.addEventListener("keydown", handleEscape);
            return () => document.removeEventListener("keydown", handleEscape);
        }
    }, [isOpen, handleEscape]);

    useEffect(() => {
        if (isOpen && project) {
            trackProjectView(project.id);
        }
    }, [isOpen, project]);

    const categoryColors = {
        Professional: "bg-blue-500/10 text-blue-500 border-blue-500/20",
        Freelance: "bg-green-500/10 text-green-500 border-green-500/20",
        Academic: "bg-purple-500/10 text-purple-500 border-purple-500/20",
    };

    if (!project) return null;

    return (
        <AnimatePresence>
            {isOpen && (
                <RemoveScroll>
                    {/* Backdrop */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.2 }}
                        onClick={onClose}
                        className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4"
                    >
                        {/* Modal Content */}
                        <motion.div
                            initial={{ opacity: 0, y: 50, scale: 0.95 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, y: 50, scale: 0.95 }}
                            transition={{ duration: 0.3, type: "spring", damping: 25 }}
                            onClick={(e) => e.stopPropagation()}
                            className="bg-card border border-border rounded-2xl w-full max-w-3xl max-h-[90vh] overflow-y-auto shadow-2xl"
                        >
                            {/* Header Image */}
                            <div className="relative h-64 bg-muted">
                                <Image
                                    src={project.imageUrl}
                                    alt={project.title}
                                    fill
                                    className="object-cover"
                                    sizes="(max-width: 768px) 100vw, 768px"
                                    onError={(e) => {
                                        const target = e.target as HTMLImageElement;
                                        target.src = "/projects/placeholder.svg";
                                    }}
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-card via-card/50 to-transparent" />

                                {/* Close Button */}
                                <button
                                    onClick={onClose}
                                    className="absolute top-4 right-4 p-2 bg-background/80 backdrop-blur-sm rounded-full text-foreground hover:bg-background transition-colors"
                                    aria-label="Close modal"
                                >
                                    <FaTimes size={18} />
                                </button>
                            </div>

                            {/* Content */}
                            <div className="p-6 md:p-8 -mt-16 relative">
                                {/* Title & Category */}
                                <div className="flex flex-wrap items-start gap-3 mb-4">
                                    <h2 className="text-2xl md:text-3xl font-bold">{project.title}</h2>
                                    <span className={`px-3 py-1 text-sm font-medium rounded-full border ${categoryColors[project.category]}`}>
                                        {project.category}
                                    </span>
                                </div>

                                {/* Role */}
                                <p className="text-primary font-medium mb-4">{project.role} • {project.date}</p>

                                {/* Full Description */}
                                <p className="text-muted-foreground mb-6 leading-relaxed">
                                    {project.fullDescription}
                                </p>

                                {/* Achievements */}
                                <div className="mb-6">
                                    <h3 className="text-lg font-semibold mb-3">Key Achievements</h3>
                                    <ul className="space-y-2">
                                        {project.achievements.map((achievement, idx) => (
                                            <li key={idx} className="flex items-start gap-3">
                                                <FaCheck className="text-primary mt-1 flex-shrink-0" size={14} />
                                                <span className="text-muted-foreground">{achievement}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>

                                {/* Key Contributions */}
                                <div className="mb-6">
                                    <h3 className="text-lg font-semibold mb-3">Key Contributions</h3>
                                    <ul className="space-y-2">
                                        {project.contributions?.map((contribution, idx) => (
                                            <li key={idx} className="flex items-start gap-3">
                                                <FaCodeBranch className="text-secondary-foreground/70 mt-1 flex-shrink-0" size={14} />
                                                <span className="text-muted-foreground">{contribution}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>

                                {/* Project Gallery */}
                                {project.images && project.images.length > 0 && (
                                    <div className="mb-6">
                                        <h3 className="text-lg font-semibold mb-3">Project Gallery</h3>
                                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                            {project.images.map((img, idx) => (
                                                <div key={idx} className="relative aspect-video rounded-lg overflow-hidden border border-border bg-muted">
                                                    <Image
                                                        src={img}
                                                        alt={`${project.title} screenshot ${idx + 1}`}
                                                        fill
                                                        className="object-cover hover:scale-105 transition-transform duration-500"
                                                        sizes="(max-width: 768px) 100vw, 50vw"
                                                        onError={(e) => {
                                                            const target = e.target as HTMLImageElement;
                                                            target.src = "/projects/placeholder.svg";
                                                        }}
                                                    />
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                )}

                                {/* Technologies */}
                                <div className="mb-6">
                                    <h3 className="text-lg font-semibold mb-3">Technologies Used</h3>
                                    <div className="flex flex-wrap gap-2">
                                        {project.technologies.map((tech) => (
                                            <span
                                                key={tech}
                                                className="flex items-center gap-2 px-3 py-1.5 bg-secondary text-secondary-foreground rounded-lg text-sm font-medium transition-colors hover:bg-secondary/80"
                                            >
                                                {getTechIcon(tech)}
                                                <span>{tech}</span>
                                            </span>
                                        ))}
                                    </div>
                                </div>

                                {/* Links */}
                                <div className="flex flex-wrap gap-3 pt-4 border-t border-border">
                                    {project.demoUrl && (
                                        <a
                                            href={project.demoUrl}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-lg font-medium hover:opacity-90 transition-opacity"
                                            onClick={() => trackExternalLink(project.demoUrl!)}
                                        >
                                            <FaExternalLinkAlt size={14} />
                                            Live Site
                                        </a>
                                    )}
                                    {project.githubUrl && (
                                        <a
                                            href={project.githubUrl}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="flex items-center gap-2 px-4 py-2 border border-border bg-background hover:bg-accent rounded-lg font-medium transition-colors"
                                            onClick={() => trackExternalLink(project.githubUrl!)}
                                        >
                                            <FaGithub size={16} />
                                            View Code
                                        </a>
                                    )}
                                </div>
                            </div>
                        </motion.div>
                    </motion.div>
                </RemoveScroll>
            )}
        </AnimatePresence>
    );
};
