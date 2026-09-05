export interface ExperienceItem {
  id: string;
  company: string;
  role: string;
  type: string;
  period: string;
  description: string;
  technologies: string[];
}

export const experienceData: ExperienceItem[] = [
  {
    id: "exp-1",
    company: "Freelance & Consult",
    role: "Full Stack & Product Engineer",
    type: "Contract",
    period: "2024 – Present",
    description:
      "Engineering end-to-end web and mobile applications for international brands, festivals, and educational platforms including the Zanzibar International Film Festival (ZIFF), Altarek LMS, and AgencyOS.",
    technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS", "PHP"],
  },
  {
    id: "exp-2",
    company: "FORMA Health Tech",
    role: "Full Stack & Mobile Engineer",
    type: "Part-time",
    period: "2024 – Present",
    description:
      "Developed the cross-platform FORMA mobile application on iOS and Android alongside the web-based coach operations dashboard, integrating AI workout recommendations and real-time scheduling.",
    technologies: ["Flutter", "Firebase", "React", "Vite", "REST APIs"],
  },
  {
    id: "exp-3",
    company: "SOLFA Africa",
    role: "Lead Full Stack Engineer",
    type: "Contract",
    period: "2023 – 2024",
    description:
      "Architected the organization's flagship web presence, built SOLFA Academy LMS for community education, and engineered SOLFA Vault — an encrypted S3-backed asset management repository.",
    technologies: ["Next.js", "PHP", "MySQL", "AWS S3", "Tailwind CSS"],
  },
  {
    id: "exp-4",
    company: "African Leadership Academy",
    role: "Diploma in Entrepreneurial Leadership & Computer Science",
    type: "Diploma",
    period: "2023 – 2025",
    description:
      "Two-year pre-university diploma program developing next-generation African leaders, with intensive focus on Entrepreneurial Leadership (EL) and Computer Science (CS). Engineered digital platforms for student ventures, including the FootPrints e-commerce platform and peer learning software.",
    technologies: ["Entrepreneurial Leadership (EL)", "Computer Science (CS)", "React", "Next.js", "TypeScript"],
  },
  {
    id: "exp-5",
    company: "Independent AI Lab",
    role: "Machine Learning & Systems Builder",
    type: "Open Source",
    period: "2023 – Present",
    description:
      "Built experimental AI applications combining vector databases (Pinecone), semantic document querying via Google Workspace APIs, and computer vision body analysis algorithms.",
    technologies: ["Python", "OpenAI / OpenRouter", "Pinecone", "Next.js"],
  },
];
