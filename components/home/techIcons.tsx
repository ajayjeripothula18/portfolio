import React, { ReactNode } from "react";
import {
    SiNestjs,
    SiTypescript,
    SiMysql,
    SiRedis,
    SiRabbitmq,
    SiDocker,
    SiKubernetes,
    SiHtml5,
    SiCss3,
    SiJavascript,
    SiGooglesheets,
    SiSpringboot,
    SiPostgresql,
    SiPython,
} from "react-icons/si";
import { FaJava, FaBrain, FaCode, FaRobot, FaServer } from "react-icons/fa";

export const getTechIcon = (tech: string): ReactNode => {
    const normalizedTech = tech.toLowerCase().replace(/\s+/g, "");

    switch (normalizedTech) {
        // Professional
        case "nestjs":
            return <SiNestjs className="text-[#E0234E]" />;
        case "typescript":
            return <SiTypescript className="text-[#3178C6]" />;
        case "mysql":
            return <SiMysql className="text-[#4479A1]" />;
        case "redis":
            return <SiRedis className="text-[#DC382D]" />;
        case "rabbitmq":
            return <SiRabbitmq className="text-[#FF6600]" />;
        case "docker":
            return <SiDocker className="text-[#2496ED]" />;
        case "kubernetes":
            return <SiKubernetes className="text-[#326CE5]" />;

        // Web
        case "html":
        case "html5":
            return <SiHtml5 className="text-[#E34F26]" />;
        case "css":
        case "css3":
            return <SiCss3 className="text-[#1572B6]" />;
        case "javascript":
        case "js":
            return <SiJavascript className="text-[#F7DF1E]" />;
        case "googlesheetsapi":
        case "googlesheets":
            return <SiGooglesheets className="text-[#34A853]" />;

        // Backend/Enterprise
        case "java":
            return <FaJava className="text-[#007396]" />;
        case "springboot":
            return <SiSpringboot className="text-[#6DB33F]" />;
        case "ibmapiconnect":
            return <FaServer className="text-[#052FAD]" />;
        case "datapower":
        case "ibmdatapower":
            return <FaServer className="text-[#052FAD]" />;
        case "postgresql":
            return <SiPostgresql className="text-[#4169E1]" />;

        // AI/ML
        case "python":
            return <SiPython className="text-[#3776AB]" />;
        case "nlp":
            return <FaBrain className="text-[#FF69B4]" />;

        default:
            return <FaCode className="text-muted-foreground" />;
    }
};
