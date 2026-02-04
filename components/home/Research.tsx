import { researchData } from "@/data";
import { FaExternalLinkAlt, FaBookOpen } from "react-icons/fa";
import Link from "next/link";

export const Research = () => {
    if (!researchData.length) return null;

    return (
        <section id="research" className="py-20 md:py-32 bg-secondary/30">
            <div className="container mx-auto px-4 md:px-0">

                <div className="text-center mb-16" data-aos="fade-up">
                    <h2 className="text-3xl md:text-5xl font-bold mb-4">Research & Publications</h2>
                    <div className="w-20 h-1 bg-primary mx-auto rounded-full" />
                </div>

                <div className="max-w-4xl mx-auto space-y-6">
                    {researchData.map((paper, index) => (
                        <div
                            key={paper.id}
                            className="bg-card border border-border p-6 md:p-8 rounded-xl shadow-sm hover:shadow-md transition-shadow group"
                            data-aos="fade-up"
                            data-aos-delay={index * 100}
                        >
                            <div className="flex flex-col md:flex-row gap-6 justify-between items-start">
                                <div className="flex-1">
                                    <div className="flex items-start gap-3 mb-2">
                                        <FaBookOpen className="text-primary mt-1 shrink-0" />
                                        <h3 className="text-xl font-bold group-hover:text-primary transition-colors">
                                            {paper.title}
                                        </h3>
                                    </div>

                                    <div className="text-sm text-muted-foreground mb-4 pl-7">
                                        <span className="font-semibold text-foreground">{paper.publication}</span> • {paper.date}
                                        {paper.verificationId && (
                                            <span className="block mt-1 font-mono text-xs opacity-70">ID: {paper.verificationId}</span>
                                        )}
                                    </div>

                                    <p className="text-muted-foreground leading-relaxed pl-7">
                                        {paper.description}
                                    </p>
                                </div>

                                <Link
                                    href={paper.link}
                                    target="_blank"
                                    className="shrink-0 flex items-center gap-2 px-4 py-2 bg-secondary text-secondary-foreground rounded-lg hover:bg-primary hover:text-primary-foreground transition-colors text-sm font-medium self-start md:self-center"
                                >
                                    Read Paper <FaExternalLinkAlt size={12} />
                                </Link>
                            </div>
                        </div>
                    ))}
                </div>

            </div>
        </section>
    );
};
