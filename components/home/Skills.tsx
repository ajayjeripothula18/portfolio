import { skillsData } from "@/data";
import { FaCode, FaLayerGroup, FaTools } from "react-icons/fa";

export const Skills = () => {
    const categories = [
        {
            title: "Languages",
            icon: <FaCode className="text-primary mb-4" size={32} />,
            items: skillsData.languages,
            delay: "100",
        },
        {
            title: "Frameworks & Libraries",
            icon: <FaLayerGroup className="text-primary mb-4" size={32} />,
            items: skillsData.frameworks,
            delay: "200",
        },
        {
            title: "Tools & DevOps",
            icon: <FaTools className="text-primary mb-4" size={32} />,
            items: skillsData.tools,
            delay: "300",
        },
    ];

    return (
        <section id="skills" className="py-20 md:py-32 bg-background">
            <div className="container mx-auto px-4 md:px-0">

                <div className="text-center mb-16" data-aos="fade-up">
                    <h2 className="text-3xl md:text-5xl font-bold mb-4">Technical Skills</h2>
                    <div className="w-20 h-1 bg-primary mx-auto rounded-full" />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
                    {categories.map((cat) => (
                        <div
                            key={cat.title}
                            className="bg-card border border-border p-8 rounded-2xl shadow-sm hover:shadow-lg transition-all hover:-translate-y-1"
                            data-aos="fade-up"
                            data-aos-delay={cat.delay}
                        >
                            <div className="text-center">
                                {cat.icon}
                                <h3 className="text-xl font-bold mb-6">{cat.title}</h3>
                            </div>

                            <div className="flex flex-wrap justify-center gap-3">
                                {cat.items.map((skill) => (
                                    <span
                                        key={skill}
                                        className="px-3 py-1.5 bg-secondary text-secondary-foreground rounded-lg text-sm font-medium hover:bg-primary hover:text-primary-foreground transition-colors cursor-default"
                                    >
                                        {skill}
                                    </span>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>

            </div>
        </section>
    );
};
