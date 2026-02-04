export interface Project {
    id: string;
    title: string;
    shortDescription: string;
    fullDescription: string;
    role: string;
    achievements: string[];
    contributions: string[]; // Specific personal contributions
    technologies: string[];
    images: string[];        // Gallery image URLs
    imageUrl: string;
    demoUrl?: string;
    githubUrl?: string;
    category: "Professional" | "Freelance" | "Academic";
    featured: boolean;
    date: string;
}

export const projectsData: Project[] = [
    {
        id: "hypermiles",
        title: "Hypermiles Travel Platform",
        shortDescription: "Microservices-based online travel booking ecosystem for flights, hotels, and buses.",
        fullDescription: "Architected and built a scalable multi-tenant SaaS application for travel booking. The platform handles high-volume real-time data processing with a schema-per-service database architecture, enabling seamless B2B and B2C travel operations.",
        role: "Technical Team Lead",
        achievements: [
            "Reduced API response times by 40% through Redis multi-level caching",
            "Designed event-driven architecture using RabbitMQ for reliable messaging",
            "Led team of 3 developers, overseeing onboarding and skill development",
            "Implemented JWT/OAuth2 authentication for secure multi-tenant access"
        ],
        contributions: [
            "Defined the microservices architecture and database schema strategies",
            "Wrote core libraries for authentication and logging shared across services",
            "Conducted code reviews and established CI/CD pipelines",
            "Managed sprint planning and stakeholder communication"
        ],
        technologies: ["NestJS", "TypeScript", "MySQL", "Redis", "Docker", "Kubernetes", "RabbitMQ"],
        imageUrl: "/projects/hypermiles.svg",
        images: [
            "/projects/hypermiles.svg",
            "/projects/placeholder.svg",
            "/projects/placeholder.svg"
        ],
        category: "Professional",
        featured: true,
        date: "2024",
    },
    {
        id: "happy-trails",
        title: "Happy Trails Travel",
        shortDescription: "Mobile-first travel website with lead capture and CMS integration.",
        fullDescription: "Spearheaded end-to-end delivery of a mobile-first travel website, encompassing requirements gathering, wireframing, development, CI/CD deployment, and post-launch maintenance. Integrated lead-capture functionality with server-side validation and Google Sheets tracking.",
        role: "Full Stack Developer",
        achievements: [
            "Delivered complete project in 2 weeks from concept to launch",
            "Achieved 95+ Lighthouse performance score with optimized assets",
            "Integrated lead-capture with real-time Google Sheets tracking",
            "Implemented responsive design with cross-browser compatibility"
        ],
        contributions: [
            "Designed the UI/UX in Figma focusing on mobile conversion",
            "Developed the frontend using clean, semantic HTML5 and CSS3",
            "Scripted the Google Sheets API integration for zero-cost CRM",
            "Optimized images and assets for varying network conditions"
        ],
        technologies: ["HTML5", "CSS3", "JavaScript", "Google Sheets API"],
        imageUrl: "/projects/happytrails.svg",
        images: [
            "/projects/happytrails.svg",
            "/projects/placeholder.svg"
        ],
        demoUrl: "https://www.happytrailstravel.in",
        category: "Freelance",
        featured: true,
        date: "2024",
    },
    {
        id: "banking-microservices",
        title: "Banking Microservices Platform",
        shortDescription: "Enterprise banking microservices using Java Spring Boot and IBM API Connect.",
        fullDescription: "Contributed to the successful deployment of banking microservices by developing and maintaining scalable applications. Utilized IBM DataPower and App Connect to integrate various systems, ensuring seamless data flow within banking projects.",
        role: "Software Engineer",
        achievements: [
            "Enhanced system efficiency by 30% through optimized microservices",
            "Integrated IBM DataPower for secure API gateway management",
            "Developed reusable components reducing development effort across projects",
            "Implemented effective debugging strategies for increased reliability"
        ],
        contributions: [
            "Refactored legacy code to modern Spring Boot standards",
            "Created unit and integration tests achieving 80% coverage",
            "Collaborated with security teams to implement banking-grade protocols",
            "Documented API endpoints using Swagger/OpenAPI"
        ],
        technologies: ["Java", "Spring Boot", "IBM API Connect", "DataPower", "PostgreSQL"],
        imageUrl: "/projects/banking.svg",
        images: [
            "/projects/banking.svg",
            "/projects/placeholder.svg"
        ],
        category: "Professional",
        featured: false,
        date: "2023",
    },
    {
        id: "ai-chatbot",
        title: "AI E-Commerce Chatbot",
        shortDescription: "AI-driven chatbot for product discovery and purchase guidance.",
        fullDescription: "Designed and developed an AI-driven web-based chatbot to assist users with product discovery, query resolution, and purchase guidance in an e-commerce context. Implemented NLP-based intent recognition and response handling to simulate human-like shopping assistance.",
        role: "Lead Developer & Researcher",
        achievements: [
            "Published research paper in IJSRSET (Peer-Reviewed Journal)",
            "Implemented NLP-based intent recognition with 85% accuracy",
            "Designed conversation flows for product search and FAQs",
            "Article ID: IJSRSET2310280"
        ],
        contributions: [
            "Researched and selected NLP libraries suited for e-commerce contexts",
            "Built the dialogue management engine in Python",
            "Created the frontend chat interface",
            "Analyzed chat logs to improve intent classification models"
        ],
        technologies: ["Python", "NLP", "HTML", "CSS", "JavaScript"],
        imageUrl: "/projects/chatbot.svg",
        images: [
            "/projects/chatbot.svg",
            "/projects/placeholder.svg"
        ],
        category: "Academic",
        featured: true,
        date: "2023",
    },
];

