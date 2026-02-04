"use client";

import { FaTimes } from "react-icons/fa";

interface ProjectFiltersProps {
    technologies: string[];
    categories: string[];
    selectedTechnologies: string[];
    selectedCategory: string | null;
    onTechnologyToggle: (tech: string) => void;
    onCategoryToggle: (category: string) => void;
    onClearAll: () => void;
}

export const ProjectFilters = ({
    technologies,
    categories,
    selectedTechnologies,
    selectedCategory,
    onTechnologyToggle,
    onCategoryToggle,
    onClearAll,
}: ProjectFiltersProps) => {
    const hasActiveFilters = selectedTechnologies.length > 0 || selectedCategory !== null;

    return (
        <div className="mb-10 space-y-6" data-aos="fade-up" data-aos-delay="100">
            {/* Category Filters */}
            <div className="flex flex-wrap justify-center gap-3">
                {categories.map((category) => (
                    <button
                        key={category}
                        onClick={() => onCategoryToggle(category)}
                        className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${selectedCategory === category
                                ? "bg-primary text-primary-foreground shadow-md"
                                : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
                            }`}
                    >
                        {category}
                    </button>
                ))}
            </div>

            {/* Technology Filters */}
            <div className="flex flex-wrap justify-center gap-2">
                {technologies.map((tech) => (
                    <button
                        key={tech}
                        onClick={() => onTechnologyToggle(tech)}
                        className={`px-3 py-1.5 rounded-md text-xs font-medium transition-all duration-200 border ${selectedTechnologies.includes(tech)
                                ? "bg-primary/20 text-primary border-primary/30"
                                : "bg-card text-muted-foreground border-border hover:border-primary/30 hover:text-foreground"
                            }`}
                    >
                        {tech}
                    </button>
                ))}
            </div>

            {/* Clear All Button */}
            {hasActiveFilters && (
                <div className="flex justify-center">
                    <button
                        onClick={onClearAll}
                        className="flex items-center gap-2 px-4 py-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
                    >
                        <FaTimes size={12} />
                        Clear all filters
                    </button>
                </div>
            )}
        </div>
    );
};
