export interface PersonalInfo {
    name: string;
    role: string;
    email: string;
    phone: string;
    location: string;
    about: string;
    resumeUrl: string;
    socials: {
        github: string;
        linkedin: string;
        twitter?: string;
    };
}

export const personalData: PersonalInfo = {
    name: "Ajay Jeripothula",
    role: "Sr. Software Engineer - Technical Lead",
    email: "ajayjeripothula705@gmail.com",
    phone: "+91 9966151953",
    location: "Hyderabad, Telangana, India",
    about: "Dynamic and results-driven Software Engineer with over 2.5 years of professional experience specializing in backend development, cloud deployment, and API integrations. Expertise in Java (Spring Boot), JavaScript, NestJS, MySQL, and CI/CD pipelines, complemented by a strong track record of building scalable microservices and cloud-native applications. Proven ability to deliver high-performance, reliable systems within the fintech and travel technology sectors.",
    resumeUrl: "/resume.pdf?v=1",
    socials: {
        github: "https://github.com/ajayjeripothula18",
        linkedin: "https://www.linkedin.com/in/ajay-jeripothula-00438a1bb/",
    },
};
