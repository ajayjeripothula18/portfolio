import { experienceData } from "@/data";
import { FaCalendarAlt, FaMapMarkerAlt } from "react-icons/fa";

export const Experience = () => {
    return (
        <section id="experience" className="py-20 md:py-32 bg-secondary/30 relative">
            <div className="container mx-auto px-4 md:px-0">

                {/* Section Header */}
                <div className="text-center mb-16" data-aos="fade-up">
                    <h2 className="text-3xl md:text-5xl font-bold mb-4">Work Experience</h2>
                    <div className="w-20 h-1 bg-primary mx-auto rounded-full" />
                </div>

                {/* Timeline */}
                <div className="relative max-w-5xl mx-auto">
                    {/* Vertical Line (Desktop Centered, Mobile Left) */}
                    <div className="absolute left-[20px] md:left-1/2 top-0 bottom-0 w-0.5 bg-border -translate-x-1/2 md:translate-x-0" />

                    <div className="space-y-12">
                        {experienceData.map((exp, index) => {
                            const isEven = index % 2 === 0;
                            return (
                                <div
                                    key={exp.id}
                                    className={`relative flex flex-col md:flex-row items-start ${isEven ? "md:flex-row-reverse" : ""
                                        }`}
                                >
                                    {/* Timeline Dot */}
                                    <div
                                        className="absolute left-[20px] md:left-1/2 w-4 h-4 bg-primary rounded-full border-4 border-background -translate-x-1/2 z-10 mt-1.5 md:mt-6"
                                        data-aos="zoom-in"
                                    />

                                    {/* Content Card Side */}
                                    <div className={`w-full md:w-1/2 pl-12 md:pl-0 ${isEven ? "md:pr-12 md:text-right" : "md:pl-12"}`}>
                                        <div
                                            className="bg-card border border-border p-6 rounded-xl shadow-sm hover:shadow-md transition-shadow relative"
                                            data-aos={isEven ? "fade-left" : "fade-right"}
                                        >
                                            {/* Mobile Arrow (Left only) */}
                                            <div className="absolute left-0 top-6 w-3 h-3 bg-card border-b border-l border-border -translate-x-1/2 rotate-45 md:hidden" />

                                            {/* Desktop Arrow */}
                                            <div
                                                className={`hidden md:block absolute top-6 w-3 h-3 bg-card border-b border-l border-border rotate-45 ${isEven
                                                        ? "-right-1.5 border-r border-t border-b-0 border-l-0" // Fix rotation for right side
                                                        : "-left-1.5"
                                                    }`}
                                                style={{ transform: isEven ? "rotate(-45deg)" : "rotate(45deg)" }}
                                            />

                                            <h3 className="text-xl font-bold text-foreground">{exp.role}</h3>
                                            <h4 className="text-lg text-primary font-medium mb-2">{exp.company}</h4>

                                            <div className={`flex flex-wrap gap-4 text-sm text-muted-foreground mb-4 ${isEven ? "md:justify-end" : ""}`}>
                                                <div className="flex items-center gap-1.5">
                                                    <FaCalendarAlt />
                                                    <span>{exp.period}</span>
                                                </div>
                                                <div className="flex items-center gap-1.5">
                                                    <FaMapMarkerAlt />
                                                    <span>{exp.location}</span>
                                                </div>
                                            </div>

                                            <p className="text-muted-foreground mb-4 leading-relaxed">
                                                {exp.description}
                                            </p>

                                            {/* Achievements */}
                                            <ul className={`space-y-2 mb-4 list-disc list-inside text-sm text-muted-foreground/90 ${isEven ? "md:text-right" : ""}`}>
                                                {exp.achievements.map((item, i) => (
                                                    // Remove list-style for right-aligned to avoid bullet positioning issues, or keep simple
                                                    <li key={i} className={isEven ? "list-none" : ""}>{item}</li>
                                                ))}
                                            </ul>

                                            {/* Skills Tags */}
                                            <div className={`flex flex-wrap gap-2 ${isEven ? "md:justify-end" : ""}`}>
                                                {exp.skills.map((skill) => (
                                                    <span
                                                        key={skill}
                                                        className="px-2.5 py-1 bg-secondary text-secondary-foreground text-xs rounded-md font-mono"
                                                    >
                                                        {skill}
                                                    </span>
                                                ))}
                                            </div>

                                        </div>
                                    </div>

                                    {/* Empty Opposite Side (Desktop) */}
                                    <div className="hidden md:block w-1/2" />
                                </div>
                            );
                        })}
                    </div>
                </div>
            </div>
        </section>
    );
};
