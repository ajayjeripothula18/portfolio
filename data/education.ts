export interface Education {
    id: string;
    degree: string;
    institution: string;
    period: string;
    description?: string;
}

export const educationData: Education[] = [
    {
        id: "btech",
        degree: "Bachelor of Technology in Computer Science",
        institution: "JNTUH",
        period: "2019 - 2023",
        description: "Graduated with honors. Focused on Data Structures, Algorithms, and Web Technologies.",
    },
];
