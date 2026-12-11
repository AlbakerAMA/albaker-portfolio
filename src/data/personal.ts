export interface SocialLink {
  label: string;
  url: string;
  handle?: string;
  iconName: string;
}

export interface PersonalInfo {
  name: string;
  watermarkName: string;
  firstName: string;
  tagline: string;
  heroSubtitles: string[];
  location: string;
  timezone: string;
  email: string;
  phone: string;
  whatsappUrl: string;
  cvUrl: string;
  stats: {
    yearsExperience: number;
    projectsCompleted: number;
  };
  narrative: {
    heroStatement: string;
    storyParagraphs: string[];
    philosophyTitle: string;
    philosophyDescription: string;
  };
  socials: SocialLink[];
}

export const personalData: PersonalInfo = {
  name: "Albaker Ahmed",
  watermarkName: "ALBAKER AHMED",
  firstName: "Albaker",
  tagline: "Full-stack Developer | ML Engineer | Founder of HereX",
  heroSubtitles: ["Full-stack Developer", "ML & Systems Engineer."],
  location: "Kigali, Rwanda",
  timezone: "Africa/Kigali",
  email: "hsnalttr@gmail.com",
  phone: "+20 100 475 9730",
  whatsappUrl: "https://wa.me/201004759730",
  cvUrl: "/Albaker_Ahmed_CV.pdf",
  stats: {
    yearsExperience: 3,
    projectsCompleted: 20,
  },
  narrative: {
    heroStatement:
      "I'm Albaker, a Full Stack Developer & ML Engineer and the founder of HereX. I build fast, reliable web and mobile products, from AI fitness apps to campus platforms for African universities.",
    storyParagraphs: [
      "In Aswan, where I was born, the internet moved slower than the Nile on a still day. For most people, that was just life. For me, it was a barrier to the world I desperately wanted to reach. Classrooms were packed, materials were outdated, and learning felt like climbing a mountain with no map.",
      "Instead of giving up, I taught myself programming through unreliable connections, gathering knowledge from any resources I could find. Joining the African Leadership Academy for a Diploma in Entrepreneurial Leadership (EL) and Computer Science (CS) changed everything — surrounded by young African leaders, I developed a deeper understanding of leadership and computer science, building real tools to personalize education and engineer scalable digital experiences.",
      "Today I study Software Engineering at African Leadership University in Kigali and lead HereX Smart Campus Ltd, a campus platform built by ALU students. I want an Africa where young people are not just users of systems built elsewhere, but the builders of the systems their own institutions run on.",
    ],
    philosophyTitle:
      "Driving measurable growth and impact through intentional design and engineering.",
    philosophyDescription:
      "Every product I build starts with understanding user goals and translating them into intuitive, high-performance systems. From concept to deployment, I focus on engineering excellence — clean codebases, low latency, modern typography, and digital experiences that leave a lasting impression.",
  },
  socials: [
    {
      label: "LinkedIn",
      url: "https://linkedin.com/in/albaker",
      handle: "in/albaker",
      iconName: "linkedin",
    },
    {
      label: "GitHub",
      url: "https://github.com/AlbakerAMA",
      handle: "@AlbakerAMA",
      iconName: "github",
    },
    {
      label: "WhatsApp",
      url: "https://wa.me/201004759730",
      handle: "+20 100 475 9730",
      iconName: "whatsapp",
    },
    {
      label: "Telegram",
      url: "https://t.me/albaker",
      handle: "@albaker",
      iconName: "telegram",
    },
    {
      label: "Upwork",
      url: "https://www.upwork.com/freelancers/~01b637996515a7ee4b",
      handle: "Albaker Ahmed",
      iconName: "upwork",
    },
  ],
};
