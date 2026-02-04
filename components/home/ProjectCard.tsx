"use client";

import { Project } from "@/data/projects";
import Image from "next/image";
import { getTechIcon } from "./techIcons";

interface ProjectCardProps {
    project: Project;
    onClick: () => void;
    delay?: number;
}

export const ProjectCard = ({ project, onClick, delay = 0 }: ProjectCardProps) => {
    const categoryColors = {
        Professional: "bg-blue-500/10 text-blue-500 border-blue-500/20",
        Freelance: "bg-green-500/10 text-green-500 border-green-500/20",
        Academic: "bg-purple-500/10 text-purple-500 border-purple-500/20",
    };

    return (
        <div
            data-aos="fade-up"
            data-aos-delay={delay}
            onClick={onClick}
            className="group bg-card border border-border rounded-xl overflow-hidden cursor-pointer transition-all duration-300 hover:shadow-xl hover:shadow-primary/5 hover:-translate-y-2 hover:border-primary/30"
        >
            {/* Image Container */}
            <div className="relative h-48 bg-muted overflow-hidden">
                <Image
                    src={project.imageUrl}
                    alt={project.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    onError={(e) => {
                        const target = e.target as HTMLImageElement;
                        target.src = "/projects/placeholder.svg";
                    }}
                />
                {/* Overlay gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                {/* Category Badge */}
                <div className="absolute top-3 left-3">
                    <span className={`px-2.5 py-1 text-xs font-medium rounded-full border ${categoryColors[project.category]}`}>
                        {project.category}
                    </span>
                </div>
            </div>

            {/* Content */}
            <div className="p-5">
                <h3 className="text-lg font-bold mb-2 group-hover:text-primary transition-colors">
                    {project.title}
                </h3>
                <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
                    {project.shortDescription}
                </p>

                {/* Technology Tags */}
                <div className="flex flex-wrap gap-2">
                    {project.technologies.slice(0, 4).map((tech) => (
                        <span
                            key={tech}
                            className="flex items-center gap-1.5 px-2 py-1 text-xs bg-secondary text-secondary-foreground rounded-md transition-colors hover:bg-secondary/80"
                        >
                            {getTechIcon(tech)}
                            <span>{tech}</span>
                        </span>
                    ))}
                    {project.technologies.length > 4 && (
                        <span className="px-2 py-1 text-xs bg-secondary text-muted-foreground rounded-md">
                            +{project.technologies.length - 4}
                        </span>
                    )}
                </div>
            </div>
        </div>
    );
};
