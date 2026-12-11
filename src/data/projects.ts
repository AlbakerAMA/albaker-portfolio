export interface Project {
  id: string;
  title: string;
  subtitle: string;
  category: "Web" | "Mobile" | "ML" | "SaaS";
  year: string;
  description: string;
  image: string;
  techStack: string[];
  features: string[];
  liveUrl?: string;
  githubUrl?: string;
  appStoreUrl?: string;
  playStoreUrl?: string;
  featured: boolean;
}

export const projectsData: Project[] = [
  {
    id: "herex-mobile",
    title: "HereX Mobile",
    subtitle: "Smart Campus App for Students",
    category: "Mobile",
    year: "2026",
    description:
      "The HereX student app for iOS and Android. Students check in to class with proof the university chooses, request excused absences, RSVP to events and enter campus with a Gate Pass, all from their own phone.",
    image: "/images/herex-mobile.jpg",
    techStack: ["Flutter", "Supabase", "Bluetooth", "Geolocation"],
    features: [
      "Hard-to-fake check-in: location, Bluetooth presence or a code that changes every 30 seconds",
      "Medical and official absence requests with private document upload",
      "Gate Pass: a single-use code that campus security scans, with guest entry",
    ],
    appStoreUrl: "https://apps.apple.com/us/app/herex-smart-attendance/id6787700576",
    playStoreUrl: "https://play.google.com/store/apps/details?id=com.attendx.app",
    featured: true,
  },
  {
    id: "herex-web",
    title: "HereX Web Portal",
    subtitle: "Campus Operations Dashboard",
    category: "SaaS",
    year: "2026",
    description:
      "The HereX web portal for facilitators, student success teams and administrators: one reliable record of attendance and campus life, connected to Canvas, with each university's data kept separate.",
    image: "/images/herex-web.jpg",
    techStack: ["Next.js", "TypeScript", "Supabase", "Canvas LTI 1.3", "Google Meet API"],
    features: [
      "Courses and rosters from Canvas, with attendance sent back to the gradebook",
      "Attendance standing, at-risk lists and office-hours booking for student success",
      "Roles and permissions, announcements, events and a full history of changes",
    ],
    liveUrl: "https://www.here-x.com/",
    featured: true,
  },
  {
    id: "ghpm-website",
    title: "GHPM Real Estate",
    subtitle: "Bilingual Property Platform",
    category: "Web",
    year: "2026",
    description:
      "A real estate website for Global Holding Projects Management (GHPM) in Cairo, with property search, project listings and lead capture, in Arabic and English and managed through a CMS.",
    image: "/images/ghpm.jpg",
    techStack: ["Next.js", "Payload CMS", "PostgreSQL", "TypeScript", "Arabic & English"],
    features: [
      "Property search with buy and rent tabs and filters for type, rooms and price",
      "Project pages with sign-up forms saved to the database and emailed to the sales team",
      "Full Arabic (right-to-left) and English versions with SEO metadata",
    ],
    liveUrl: "https://global-holding-site.vercel.app/",
    featured: true,
  },
  {
    id: "manise-creates",
    title: "Manise Creates",
    subtitle: "Filmmaker Portfolio",
    category: "Web",
    year: "2026",
    description:
      "A custom portfolio website for a visual media creator and filmmaker, rebuilt from an Adobe Portfolio site into a cinematic, fast Next.js experience for films, photography and video essays.",
    image: "/images/manise-creates.jpg",
    techStack: ["Next.js 16", "React 19", "TypeScript", "Lenis"],
    features: [
      "Cinematic intro sequence and screening room for films and video essays",
      "Photography series with standalone views and a project dossier view",
      "Contact form with email delivery",
    ],
    liveUrl: "https://manisecreates.vercel.app/",
    featured: false,
  },
  {
    id: "sylli",
    title: "Syilli",
    subtitle: "AI Tutor for Cambridge A Level",
    category: "ML",
    year: "2026",
    description:
      "An AI study platform for Cambridge International A Level, starting with Computer Science (9618). It tutors from the syllabus, sets exam-style questions from past papers and marks answers against mark-scheme points, building on a model I made at ALA to predict past-paper question patterns.",
    image: "/images/syilli.jpg",
    techStack: ["Next.js", "TypeScript", "Claude API", "BM25 Retrieval", "Spaced Repetition"],
    features: [
      "Knowledge graph of every 9618 syllabus topic and learning objective",
      "Tutor grounded in the syllabus, past papers and mark schemes, with self-marking",
      "Learner model with memory scheduling and a review queue",
    ],
    liveUrl: "https://sylli-neon.vercel.app/",
    featured: true,
  },
  {
    id: "ziff-film-festival",
    title: "ZIFF Film Festival",
    subtitle: "Official Festival Portal",
    category: "Web",
    year: "2024",
    description:
      "The official international web platform for the Zanzibar International Film Festival (ZIFF), featuring film selections, schedules, screening schedules, and submission portals.",
    image: "/images/ziff.png",
    techStack: ["JavaScript", "HTML5", "PHP", "Bootstrap", "Responsive UI"],
    features: [
      "Interactive daily screening schedule with dynamic time filters",
      "Official selection archive and award listing showcase",
      "Bilingual international audience support (English & Kiswahili)",
    ],
    liveUrl: "https://ziff.or.tz/",
    featured: true,
  },
  {
    id: "agency-os",
    title: "AgencyOS",
    subtitle: "Agency Management Suite",
    category: "SaaS",
    year: "2024",
    description:
      "A high-performance internal task, project, and client management operating panel engineered for fast-moving digital marketing and production agencies.",
    image: "/images/agencyos.png",
    techStack: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
    features: [
      "Kanban task pipelines and milestone deliverables tracking",
      "Comprehensive client database with real-time project status overview",
      "Optimized dark dashboard architecture built for day-to-day agency workflows",
    ],
    liveUrl: "https://www.alphagency.cloud/",
    featured: true,
  },
  {
    id: "altarek-platform",
    title: "Altarek LMS",
    subtitle: "Egyptian High School Platform",
    category: "Web",
    year: "2024",
    description:
      "A comprehensive learning management system tailored for thousands of Egyptian high school students studying Philosophy, Logic, and Psychology under Dr. Tarek Ramadan.",
    image: "/images/altarek.png",
    techStack: ["React", "Vite", "Tailwind CSS", "Arabic Typography"],
    features: [
      "High-speed video streaming integrated with mental map diagrams",
      "Smart assessment question bank with automatic grading",
      "Subscription engine and parent progress analytics dashboard",
    ],
    liveUrl: "https://www.altarek.xyz/",
    featured: true,
  },
  {
    id: "forma-app",
    title: "FORMA AI Fitness",
    subtitle: "AI Personal Trainer Ecosystem",
    category: "Mobile",
    year: "2026",
    description:
      "An AI fitness app I founded that generates workouts and nutrition plans, used by 500+ people, with customized coaching, macro tracking and physique scanning.",
    image: "/images/forma.png",
    techStack: ["Flutter", "Firebase", "AI Vision APIs", "REST Services"],
    features: [
      "Adaptive workout generator tailoring routines to available equipment",
      "Bilingual interface (Arabic & English) with real-time coach booking",
      "Published natively on Apple App Store and Google Play Store",
    ],
    appStoreUrl: "https://apps.apple.com/eg/app/forma-train-smart/id6759920308",
    playStoreUrl: "https://play.google.com/store/apps/details?id=com.forma.by",
    featured: true,
  },
  {
    id: "forma-coach-dashboard",
    title: "FORMA Dashboard",
    subtitle: "Coach Analytics & Operations",
    category: "Web",
    year: "2024",
    description:
      "Modern coaching workspace built for personal trainers and nutritionists to manage client rosters, track fitness consistency, and schedule 1-on-1 consultations.",
    image: "/images/forma-dashboard.jpg",
    techStack: ["React", "Vite", "Vanilla CSS", "React Router"],
    features: [
      "Client medical stats and bio-metric timeline charts",
      "Rich workout documentation and session notes interface",
      "Calendar booking and workout compliance tracker",
    ],
    liveUrl: "https://forma-web-chi.vercel.app/",
    featured: true,
  },
  {
    id: "solfa-vault",
    title: "SOLFA Vault",
    subtitle: "Secure Cloud Storage",
    category: "SaaS",
    year: "2023",
    description:
      "A secure, scalable web-based file management and access-control repository for SOLFA Africa, backed by cloud storage and granular permissions.",
    image: "/images/vault.jpg",
    techStack: ["PHP", "MySQL", "AWS S3", "Tailwind CSS", "JavaScript"],
    features: [
      "Multi-tier role management (Admins, Coordinators, Field Partners)",
      "AWS S3 encrypted storage with signed temporary download links",
      "Document comment threads and collaborative audit logging",
    ],
    liveUrl: "https://vault.solfaafrica.org/login",
    featured: true,
  },
  {
    id: "lajiktech",
    title: "Lajiktech",
    subtitle: "African Digital Skills Hub",
    category: "Web",
    year: "2024",
    description:
      "A pan-African youth technology ecosystem connecting emerging software engineering talent with global client projects.",
    image: "/images/lajiktech.png",
    techStack: ["React", "Vite", "Tailwind CSS"],
    features: [
      "Developer skill verification pipeline",
      "Interactive course modules and client showcase",
      "Modern editorial interface engineered for low-bandwidth environments",
    ],
    liveUrl: "https://lajiktech.com/home",
    featured: false,
  },
  {
    id: "nafscure",
    title: "NafsCure",
    subtitle: "Crisis Psychological Support",
    category: "Web",
    year: "2024",
    description:
      "Humanitarian mental health platform connecting volunteers and licensed clinicians to provide accessible psychological aid in conflict regions.",
    image: "/images/nafscure.jpg",
    techStack: ["Next.js", "React", "Tailwind CSS", "Vercel"],
    features: [
      "Confidential intake flow and anonymous request routing",
      "Emergency multilingual crisis guide and hotline directory",
      "Ultra-lightweight accessibility optimized for weak mobile connections",
    ],
    liveUrl: "https://nafscure.solfaafrica.org/",
    featured: false,
  },
  {
    id: "personal-chat-bot",
    title: "DocuSense AI",
    subtitle: "Google Docs Intelligence",
    category: "ML",
    year: "2024",
    description:
      "An intelligent semantic assistant allowing users to interrogate Google Docs archives using LLM embeddings and context-aware responses.",
    image: "/images/ML.jpg",
    techStack: ["Next.js", "TypeScript", "Google Drive API", "OpenRouter"],
    features: [
      "Service account Google Workspace document ingestion",
      "Vector embeddings and retrieval-augmented prompt engineering",
      "Streamed chat completions with source document citations",
    ],
    githubUrl: "https://github.com/AlbakerAMA/PersonalChatBot",
    featured: false,
  },
  {
    id: "solfa-web-app",
    title: "SOLFA Web Platform",
    subtitle: "Sustainable Agriculture Hub",
    category: "Web",
    year: "2024",
    description:
      "Official web platform for SOLFA, empowering marginalized communities through sustainable agriculture and localized community development across Africa.",
    image: "/images/solfa.jpg",
    techStack: ["Next.js", "Tailwind CSS", "Vercel", "TypeScript"],
    features: [
      "Community engagement hub & initiative showcase",
      "Fast responsive frontend optimized for global reach",
      "Scalable modern CMS architecture",
    ],
    liveUrl: "https://solfaafrica.org/",
    featured: false,
  },
  {
    id: "solfa-academy",
    title: "Solfa Academy",
    subtitle: "Modern EdTech Platform",
    category: "Web",
    year: "2024",
    description:
      "A modern educational platform with role-based dashboards for students, instructors, and administrators, with quiz engines and course enrollments.",
    image: "/images/solfa-academy.jpg",
    techStack: ["Next.js 15", "React 19", "TypeScript", "Tailwind CSS"],
    features: [
      "Role-based access control for students and teachers",
      "Course enrollment pipeline with video modules",
      "Interactive assessment quiz engine",
    ],
    liveUrl: "https://academy.solfaafrica.org/",
    featured: false,
  },
  {
    id: "fixmate",
    title: "FixMate",
    subtitle: "AI Diagnostics for Technicians",
    category: "Mobile",
    year: "2024",
    description:
      "A Flutter mobile app powered by Firebase and an AI diagnostic assistant designed specifically for on-site machine repair technicians.",
    image: "/images/mobile-app.jpg",
    techStack: ["Flutter", "Firebase", "AI Chatbot", "Dart"],
    features: [
      "Real-time customer & job order management",
      "AI assistant for immediate machine troubleshooting",
      "Offline-first cloud syncing with Firebase",
    ],
    githubUrl: "https://github.com/AlbakerAMA/FixMate.git",
    featured: false,
  },
  {
    id: "body-analysis",
    title: "Body Analysis AI",
    subtitle: "Biometric Vision & Health Insights",
    category: "ML",
    year: "2024",
    description:
      "An advanced body composition assessment tool estimating body fat, physique metrics, and actionable health recommendations using computer vision APIs.",
    image: "/images/ML.jpg",
    techStack: ["Next.js", "TypeScript", "Nyckel API", "MoonshotAI", "Tailwind CSS"],
    features: [
      "Computer vision body composition analysis via Nyckel API",
      "Visual intelligence and tailored reports via MoonshotAI",
      "Personalized nutrition & workout recommendation blueprint",
    ],
    liveUrl: "https://body-analysis.vercel.app",
    githubUrl: "https://github.com/AlbakerAMA/Body-Analysis",
    featured: false,
  },
  {
    id: "footprints-web-app",
    title: "FootPrints Store",
    subtitle: "E-Commerce Merchandise Web",
    category: "Web",
    year: "2023",
    description:
      "An e-commerce platform designed and built for the African Leadership Academy student-led merchandise brand.",
    image: "/images/footprints.jpg",
    techStack: ["Next.js", "Tailwind CSS", "Vercel", "Stripe"],
    features: [
      "Seamless product browsing and ordering flow",
      "Ultra-fast checkout experience with responsive layouts",
      "Scalable modern web architecture",
    ],
    liveUrl: "https://footprints.alastudents.org/",
    featured: false,
  },
  {
    id: "footprints-mobile-app",
    title: "FootPrints Mobile",
    subtitle: "Native Shopping App",
    category: "Mobile",
    year: "2023",
    description:
      "Cross-platform mobile shopping application allowing ALA community members to order custom merchandise on the go.",
    image: "/images/mobile-app.jpg",
    techStack: ["Flutter", "Firebase", "Dart", "REST API"],
    features: [
      "Intuitive native mobile storefront interface",
      "Real-time order tracking and push alerts",
      "Cross-device consistency across iOS and Android",
    ],
    githubUrl: "https://github.com/AlbakerAMA/FootPrintsApp",
    featured: false,
  },
  {
    id: "albakerama-portfolio",
    title: "Albaker Portfolio V1",
    subtitle: "RAG AI Assistant Portfolio",
    category: "Web",
    year: "2024",
    description:
      "The predecessor personal portfolio featuring a full RAG AI assistant integrated with Pinecone vector database and Hugging Face embeddings.",
    image: "/images/port.jpg",
    techStack: ["Next.js 15", "React 19", "Tailwind CSS", "Pinecone", "OpenRouter"],
    features: [
      "RAG vector database search across career achievements",
      "Context-aware interactive conversational interface",
      "Framer Motion micro-animations",
    ],
    liveUrl: "https://albaker-portfolio.vercel.app/",
    githubUrl: "https://github.com/AlbakerAMA/albaker-portfolio",
    featured: false,
  },
];
