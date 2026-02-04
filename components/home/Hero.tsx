import { personalData, experienceData, projectsData } from "@/data";
import { FaArrowDown, FaGithub, FaLinkedin } from "react-icons/fa";
import Link from "next/link";

export const Hero = () => {
    // Calculate Years of Experience (approximate from 2023 start)
    const startYear = 2023;
    const currentYear = new Date().getFullYear();
    const yearsExp = currentYear - startYear;

    return (
        <section id="about" className="min-h-screen flex flex-col justify-center items-center relative pt-20 pb-10 px-4 md:px-0">
            <div className="container mx-auto text-center z-10">

                {/* Intro Tag */}
                <div
                    data-aos="fade-down"
                    data-aos-delay="100"
                    className="inline-block px-3 py-1 mb-6 text-sm font-mono text-primary bg-primary/10 rounded-full border border-primary/20"
                >
                    Hello, World! I am
                </div>

                {/* Name */}
                <h1
                    data-aos="fade-up"
                    data-aos-delay="200"
                    className="text-5xl md:text-7xl font-bold mb-6 tracking-tight"
                >
                    {personalData.name}
                    <span className="text-primary">.</span>
                </h1>

                {/* Role */}
                <h2
                    data-aos="fade-up"
                    data-aos-delay="300"
                    className="text-2xl md:text-4xl text-muted-foreground font-medium mb-8"
                >
                    {personalData.role}
                </h2>

                {/* Description */}
                <p
                    data-aos="fade-up"
                    data-aos-delay="400"
                    className="max-w-2xl mx-auto text-lg text-muted-foreground mb-12 leading-relaxed"
                >
                    {personalData.about}
                </p>

                {/* Action Buttons */}
                <div
                    data-aos="fade-up"
                    data-aos-delay="500"
                    className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16"
                >
                    <Link
                        href="#projects"
                        className="px-8 py-3 bg-primary text-primary-foreground rounded-lg font-medium hover:opacity-90 transition-opacity"
                    >
                        View Work
                    </Link>
                    <div className="flex gap-4">
                        <Link
                            href={personalData.socials.github}
                            target="_blank"
                            className="p-3 bg-secondary text-secondary-foreground rounded-lg hover:bg-secondary/80 transition-colors"
                            aria-label="GitHub"
                        >
                            <FaGithub size={20} />
                        </Link>
                        <Link
                            href={personalData.socials.linkedin}
                            target="_blank"
                            className="p-3 bg-secondary text-secondary-foreground rounded-lg hover:bg-secondary/80 transition-colors"
                            aria-label="LinkedIn"
                        >
                            <FaLinkedin size={20} />
                        </Link>
                    </div>
                </div>

                {/* Metrics */}
                <div
                    data-aos="fade-up"
                    data-aos-delay="600"
                    className="grid grid-cols-2 md:grid-cols-3 gap-8 max-w-3xl mx-auto border-t border-border pt-12"
                >
                    <div className="flex flex-col">
                        <span className="text-4xl font-bold font-mono text-primary">{yearsExp}+</span>
                        <span className="text-sm text-muted-foreground mt-2">Years of Experience</span>
                    </div>
                    <div className="flex flex-col">
                        <span className="text-4xl font-bold font-mono text-primary">{projectsData.length}+</span>
                        <span className="text-sm text-muted-foreground mt-2">Projects Completed</span>
                    </div>
                    <div className="col-span-2 md:col-span-1 flex flex-col">
                        {/* Using experienceData length as a proxy for 'Companies' or simpler metric */}
                        <span className="text-4xl font-bold font-mono text-primary">{experienceData.length}</span>
                        <span className="text-sm text-muted-foreground mt-2">Companies Worked</span>
                    </div>
                </div>
            </div>

            {/* Scroll Indicator */}
            <div
                className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce hidden md:block"
                aria-hidden="true"
            >
                <FaArrowDown className="text-muted-foreground opacity-50" size={24} />
            </div>

            {/* Background Decor */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10 pointer-events-none">
                <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
                <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-primary/5 rounded-full blur-3xl" />
            </div>
        </section>
    );
};
