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
    id: "exp-herex",
    company: "HereX Smart Campus Ltd",
    role: "Founder & CEO",
    type: "Founder",
    period: "2026 – Present",
    description:
      "Founded and lead HereX, a campus platform registered in Rwanda. Built the mobile app (iOS and Android) and web portal for verified attendance, Canvas integration, absence requests, events and campus access, and now working with Rwandan universities on evaluations.",
    technologies: ["Flutter", "Next.js", "Supabase", "Canvas LTI 1.3", "Bluetooth"],
  },
  {
    id: "exp-forma",
    company: "FORMA",
    role: "Founder & CEO",
    type: "Founder",
    period: "Mar 2026 – Present",
    description:
      "Founded and built FORMA, an AI fitness app that generates workouts and nutrition plans, with 500+ users on the App Store and Google Play, plus a web dashboard for coaches. Lead product, engineering and go-to-market.",
    technologies: ["Flutter", "Firebase", "React", "Vite", "AI APIs"],
  },
  {
    id: "exp-ziff",
    company: "Zanzibar International Film Festival (ZIFF)",
    role: "Tech Manager",
    type: "Part-time",
    period: "Apr 2026 – Present",
    description:
      "Manage tech operations for one of Africa's leading international film festivals, including the festival website, automation workflows and a visitor chatbot.",
    technologies: ["PHP", "JavaScript", "n8n", "Chatbots"],
  },
  {
    id: "exp-freelance",
    company: "Freelance & Consult",
    role: "Full Stack & Product Engineer",
    type: "Contract",
    period: "2024 – Present",
    description:
      "Building web and mobile applications for brands, festivals and education platforms, including Altarek LMS and AgencyOS.",
    technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS", "PHP"],
  },
  {
    id: "exp-lajiktech",
    company: "Lajiktech",
    role: "Frontend Developer",
    type: "Contract",
    period: "Nov 2025 – Apr 2026",
    description:
      "Built frontend features and reusable React UI components for Africa Learning Link (ALL).",
    technologies: ["React", "Vite", "Tailwind CSS"],
  },
  {
    id: "exp-solfa",
    company: "SOLFA Africa",
    role: "Developer & Team Lead",
    type: "Contract",
    period: "Jul 2024 – Nov 2025",
    description:
      "Led a team of developers that delivered 4+ projects, including the SOLFA web platform, SOLFA Academy and SOLFA Vault, and designed and deployed a custom machine learning model.",
    technologies: ["Next.js", "PHP", "MySQL", "AWS S3", "Python"],
  },
  {
    id: "exp-alu",
    company: "African Leadership University (ALU)",
    role: "BSc Software Engineering",
    type: "Degree",
    period: "2026 – Present",
    description:
      "Studying Software Engineering in Kigali, Rwanda, alongside building HereX with fellow ALU students.",
    technologies: ["Software Engineering", "Entrepreneurship"],
  },
  {
    id: "exp-ala",
    company: "African Leadership Academy",
    role: "Diploma in Entrepreneurial Leadership & Computer Science",
    type: "Diploma",
    period: "2023 – 2025",
    description:
      "Two-year pre-university diploma for young African leaders, with A Levels in Mathematics, Computer Science and Physics. Built the FootPrints store and app for a student venture and tutored peers in computer science.",
    technologies: ["Entrepreneurial Leadership (EL)", "Computer Science (CS)", "Flutter", "React"],
  },
];
