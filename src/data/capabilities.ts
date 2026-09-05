export interface Capability {
  number: string;
  title: string;
  description: string;
  tags: string[];
}

export const capabilitiesData: Capability[] = [
  {
    number: "01",
    title: "Full Stack Development",
    description:
      "Building scalable and high-performance web applications using Next.js, React, Node.js, and TypeScript, with robust backend architectures, secure RESTful APIs, and clean code practices.",
    tags: ["Next.js", "React", "TypeScript", "Node.js", "PostgreSQL"],
  },
  {
    number: "02",
    title: "UI/UX & Creative Engineering",
    description:
      "Crafting modern, editorial, responsive interfaces with custom design systems, Tailwind CSS, GSAP, and smooth motion design. Translating complex user flows into effortless experiences.",
    tags: ["Tailwind CSS", "Motion Design", "Design Systems", "Figma"],
  },
  {
    number: "03",
    title: "Scalable SaaS Architecture",
    description:
      "Developing end-to-end cloud platforms with role-based access control, secure authentication, database indexing, asset storage with AWS S3, and optimized serverless deployments.",
    tags: ["SaaS Architecture", "AWS S3", "Supabase", "Firebase", "MySQL"],
  },
  {
    number: "04",
    title: "AI & Machine Learning",
    description:
      "Integrating state-of-the-art AI models, retrieval-augmented generation (RAG), vector embeddings, and computer vision diagnostics into practical, client-facing software.",
    tags: ["OpenAI / OpenRouter", "Pinecone", "Python", "Computer Vision"],
  },
];
