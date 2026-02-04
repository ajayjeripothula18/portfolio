"use client";

import { useState, useMemo, useEffect } from "react";
import { projectsData, Project } from "@/data/projects";
import { ProjectCard } from "./ProjectCard";
import { ProjectFilters } from "./ProjectFilters";
import { ProjectModal } from "./ProjectModal";
import AOS from "aos";

export const Projects = () => {
    const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
    const [selectedTechnologies, setSelectedTechnologies] = useState<string[]>([]);
    const [modalProject, setModalProject] = useState<Project | null>(null);
    const [isModalOpen, setIsModalOpen] = useState(false);

    // Extract unique technologies and categories
    const allTechnologies = useMemo(() =>
        Array.from(new Set(projectsData.flatMap(p => p.technologies))).sort(),
        []);

    const allCategories = useMemo(() =>
        Array.from(new Set(projectsData.map(p => p.category))).sort(),
        []);

    // Filter Logic
    const filteredProjects = useMemo(() => {
        return projectsData.filter((project) => {
            const matchesCategory = selectedCategory ? project.category === selectedCategory : true;
            const matchesTech = selectedTechnologies.length === 0 ||
                selectedTechnologies.every(tech => project.technologies.includes(tech));

            return matchesCategory && matchesTech;
        });
    }, [selectedCategory, selectedTechnologies]);

    // Handle Filters
    const handleCategoryToggle = (category: string) => {
        setSelectedCategory(prev => prev === category ? null : category);
    };

    const handleTechnologyToggle = (tech: string) => {
        setSelectedTechnologies(prev =>
            prev.includes(tech)
                ? prev.filter(t => t !== tech)
                : [...prev, tech]
        );
    };

    const clearFilters = () => {
        setSelectedCategory(null);
        setSelectedTechnologies([]);
    };

    // Refresh AOS when filters change
    useEffect(() => {
        setTimeout(() => {
            AOS.refresh();
        }, 100);
    }, [filteredProjects.length]);

    // Modal Handlers
    const openModal = (project: Project) => {
        setModalProject(project);
        setIsModalOpen(true);
    };

    const closeModal = () => {
        setIsModalOpen(false);
        // Delay clearing project to allow animation to finish
        setTimeout(() => setModalProject(null), 300);
    };

    return (
        <section id="projects" className="py-20 md:py-32 bg-secondary/30 scroll-mt-20">
            <div className="container mx-auto px-4 md:px-0">

                {/* Section Header */}
                <div className="text-center mb-16" data-aos="fade-up">
                    <h2 className="text-3xl md:text-5xl font-bold mb-4">Featured Projects</h2>
                    <div className="w-20 h-1 bg-primary mx-auto rounded-full mb-6" />
                    <p className="text-muted-foreground max-w-2xl mx-auto">
                        Explore my portfolio of professional work, freelance projects, and academic research.
                        Use the filters below to narrow down by technology or project type.
                    </p>
                </div>

                {/* Filters */}
                <ProjectFilters
                    technologies={allTechnologies}
                    categories={allCategories}
                    selectedTechnologies={selectedTechnologies}
                    selectedCategory={selectedCategory}
                    onCategoryToggle={handleCategoryToggle}
                    onTechnologyToggle={handleTechnologyToggle}
                    onClearAll={clearFilters}
                />

                {/* Counter */}
                <div className="text-center mb-8 text-sm text-muted-foreground" data-aos="fade-in">
                    Showing {filteredProjects.length} of {projectsData.length} projects
                </div>

                {/* Grid */}
                {filteredProjects.length > 0 ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
                        {filteredProjects.map((project, index) => (
                            <ProjectCard
                                key={project.id}
                                project={project}
                                onClick={() => openModal(project)}
                                delay={index * 100}
                            />
                        ))}
                    </div>
                ) : (
                    <div className="text-center py-20 bg-card/50 rounded-xl border border-dashed border-border">
                        <p className="text-muted-foreground">No projects match the selected filters.</p>
                        <button
                            onClick={clearFilters}
                            className="mt-4 text-primary hover:underline"
                        >
                            Clear filters
                        </button>
                    </div>
                )}
            </div>

            {/* Modal */}
            <ProjectModal
                project={modalProject}
                isOpen={isModalOpen}
                onClose={closeModal}
            />
        </section>
    );
};
