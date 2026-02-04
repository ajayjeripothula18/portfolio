import { educationData } from "@/data";
import { FaGraduationCap, FaUniversity } from "react-icons/fa";

export const Education = () => {
    return (
        <section id="education" className="py-20 md:py-32 bg-background border-t border-border">
            <div className="container mx-auto px-4 md:px-0">

                <div className="text-center mb-16" data-aos="fade-up">
                    <h2 className="text-3xl md:text-5xl font-bold mb-4">Education</h2>
                    <div className="w-20 h-1 bg-primary mx-auto rounded-full" />
                </div>

                <div className="max-w-4xl mx-auto grid gap-6 md:grid-cols-2">
                    {educationData.map((edu, index) => (
                        <div
                            key={edu.id}
                            className="bg-card border border-border p-6 rounded-xl shadow-sm hover:shadow-md transition-shadow flex gap-4"
                            data-aos="fade-up"
                            data-aos-delay={index * 100}
                        >
                            <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center shrink-0 text-primary">
                                <FaGraduationCap size={24} />
                            </div>

                            <div>
                                <h3 className="text-lg font-bold">{edu.degree}</h3>
                                <div className="flex items-center gap-2 text-muted-foreground mb-2 text-sm">
                                    <FaUniversity size={14} />
                                    <span>{edu.institution}</span>
                                </div>
                                <div className="text-xs font-mono bg-secondary text-secondary-foreground inline-block px-2 py-1 rounded mb-3">
                                    {edu.period}
                                </div>
                                {edu.description && (
                                    <p className="text-sm text-muted-foreground leading-relaxed">
                                        {edu.description}
                                    </p>
                                )}
                            </div>
                        </div>
                    ))}
                </div>

            </div>
        </section>
    );
};
