export interface Experience {
    id: string;
    role: string;
    company: string;
    location: string;
    period: string; // e.g., "Jan 2023 - Present"
    description: string;
    achievements: string[];
    skills: string[];
}

export const experienceData: Experience[] = [
    {
        id: "hypermiles",
        role: "Sr. Software Engineer - Technical Lead",
        company: "Hypermiles TravelTech Pvt Ltd",
        location: "Hyderabad, Telangana",
        period: "Nov 2024 - Present",
        description: "Developing a microservices-based online travel booking ecosystem (flights, hotels, buses).",
        achievements: [
            "Built backend services using NestJS, TypeScript, MySQL, and Redis",
            "Integrated major travel suppliers including TBO (Flights & Hotels), Yatra (Hotels), Travelport (Flights), and Redbus (Bus bookings)",
            "Implemented JWT & OAuth2 authentication, and Redis multi-level caching",
            "Designed and deployed services using Docker, Kubernetes, and RabbitMQ",
        ],
        skills: ["NestJS", "TypeScript", "MySQL", "Redis", "Docker", "Kubernetes", "RabbitMQ", "JWT", "OAuth2"],
    },
    {
        id: "eidiko",
        role: "Software Engineer",
        company: "Eidiko System Integrators",
        location: "Hyderabad, Telangana",
        period: "Jun 2023 - Aug 2024",
        description: "Contributed to the successful deployment of banking microservices.",
        achievements: [
            "Developed and maintained scalable applications using Java Spring Boot and IBM API Connect",
            "Enhanced system efficiency by 30% through optimized microservices",
            "Utilized IBM DataPower and App Connect to integrate various systems",
            "Collaborated with senior developers on various banking projects",
        ],
        skills: ["Java", "Spring Boot", "IBM API Connect", "IBM DataPower", "IBM App Connect"],
    },
];
