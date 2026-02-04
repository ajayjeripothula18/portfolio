export interface ResearchPaper {
    id: string;
    title: string;
    publication: string;
    date: string;
    description: string;
    link: string;
    verificationId?: string;
}

export const researchData: ResearchPaper[] = [
    {
        id: "chatbot-ijsrset",
        title: "AI-Based E-Commerce Chatbot",
        publication: "International Journal of Scientific Research in Science, Engineering and Technology (IJSRSET)",
        date: "2023",
        description: "Research on implementing AI-driven customer support automation using NLP techniques.",
        link: "https://ijsrset.com",
        verificationId: "IJSRSET2310280",
    },
];
