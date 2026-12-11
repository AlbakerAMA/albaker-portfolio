import { NextResponse } from "next/server";
import { personalData } from "@/data/personal";
import { projectsData } from "@/data/projects";

// Knowledge base summary about Albaker Ahmed
const KNOWLEDGE_BASE = `
Name: ${personalData.name} (${personalData.firstName})
Title: ${personalData.tagline}
Location: ${personalData.location} (Timezone: ${personalData.timezone})
Email: ${personalData.email}
Phone: ${personalData.phone}
WhatsApp: ${personalData.whatsappUrl}
GitHub: https://github.com/AlbakerAMA
LinkedIn: https://linkedin.com/in/albaker
Telegram: https://t.me/albaker
Upwork: https://www.upwork.com/freelancers/~01b637996515a7ee4b

Story & Background:
Born in Aswan, Egypt, where internet connectivity was slow and education was rigid and memorization-heavy. Taught himself coding from whatever materials he could find. Now a Software Engineering student at African Leadership University (ALU) in Kigali, Rwanda, and founder & CEO of HereX Smart Campus Ltd (here-x.com), a campus platform for verified attendance, student success, events and campus access. Earned admission to the prestigious African Leadership Academy (ALA, 2023-2025) in Johannesburg, South Africa — a two-year Diploma program developing the next generation of African leaders, where he focused intensively on Entrepreneurial Leadership (EL) and Computer Science (CS).

Mission & Vision:
To turn frustration into innovation and make quality, personalized education not just a privilege, but an accessible right for anyone, anywhere through AI and high-performance software.

Core Disciplines & Capabilities:
1. Full Stack Web & Mobile Engineering: Next.js 15, React 19, TypeScript, Flutter, Tailwind CSS, Node.js, PHP, Python.
2. AI & Machine Learning Systems: LLM integrations, RAG pipelines, Pinecone vector search, computer vision (Nyckel API), PyTorch, TensorFlow, OpenRouter.
3. SaaS Architecture & Cloud Infrastructure: AWS S3, Firebase, Supabase, PostgreSQL, MySQL, Vercel, RESTful & GraphQL APIs.
4. Product Design & Motion Engineering: GSAP, Lenis, Framer Motion, design systems, typography-first editorial UI/UX.

Verified Projects (${projectsData.length} Total):
${projectsData
  .map(
    (p, i) =>
      `${i + 1}. ${p.title} (${p.category}, ${p.year}) - ${p.description} Tech: ${p.techStack.join(", ")}. ${
        p.liveUrl ? `Live: ${p.liveUrl}` : ""
      } ${p.githubUrl ? `GitHub: ${p.githubUrl}` : ""}`
  )
  .join("\n")}
`;

// Fast rule-based knowledge matching engine for instant local responses
function getLocalSmartResponse(query: string): string {
  const q = query.toLowerCase();

  if (q.includes("hi") || q.includes("hello") || q.includes("hey") || q.includes("who are you")) {
    return `Hello! 👋 I'm Albaker's AI Assistant. I can tell you all about Albaker's background, his ${projectsData.length} full-stack & AI projects, his engineering stack, or how to get in touch with him. What would you like to know?`;
  }

  if (q.includes("background") || q.includes("story") || q.includes("aswan") || q.includes("ala") || q.includes("african leadership academy")) {
    return `Albaker was born in Aswan, Egypt, where sluggish internet connections and rigid schooling fueled his drive to teach himself programming. He earned admission to the African Leadership Academy (ALA, Class of 2025) in Johannesburg, South Africa — a two-year pre-university Diploma program for emerging African leaders. At ALA, he specialized deeply in Entrepreneurial Leadership (EL) and Computer Science (CS), engineering software for student-led ventures (like FootPrints) and exploring how AI can transform education.`;
  }

  if (q.includes("project") || q.includes("work") || q.includes("built") || q.includes("portfolio")) {
    return `Albaker has engineered ${projectsData.length} verified projects across Web, Mobile, ML, and SaaS. Flagship highlights include:
• **HereX**: Smart campus platform for African universities, founded by Albaker (here-x.com).
• **Zanzibar International Film Festival (ZIFF)**: Official international festival platform (ziff.or.tz).
• **AgencyOS**: High-throughput agency management suite (alphagency.cloud).
• **Altarek LMS**: Egyptian high school learning platform serving thousands of students (altarek.xyz).
• **FORMA AI Fitness**: AI workout companion on Apple App Store & Google Play.
• **SOLFA Vault & Academy**: Secure cloud storage and EdTech platforms for SOLFA Africa.
• **DocuSense AI & Body Analysis**: Computer vision & Google Docs LLM retrieval tools.
You can explore the full interactive showcase in the Work section!`;
  }

  if (q.includes("contact") || q.includes("hire") || q.includes("email") || q.includes("phone") || q.includes("whatsapp") || q.includes("reach")) {
    return `You can connect directly with Albaker:
• **Email**: [${personalData.email}](mailto:${personalData.email})
• **WhatsApp**: [${personalData.phone}](${personalData.whatsappUrl})
• **LinkedIn**: [in/albaker](https://linkedin.com/in/albaker)
• **GitHub**: [github.com/AlbakerAMA](https://github.com/AlbakerAMA)
• **Upwork**: [Profile](https://www.upwork.com/freelancers/~01b637996515a7ee4b)
Or simply leave a message in the direct contact form at the bottom of this page!`;
  }

  if (q.includes("skill") || q.includes("stack") || q.includes("tech") || q.includes("technologies") || q.includes("react") || q.includes("next")) {
    return `Albaker's core technical stack includes:
• **Frontend / Web**: Next.js 15, React 19, TypeScript, Tailwind CSS, GSAP motion, Lenis smooth scrolling.
• **Mobile**: Flutter, Dart, Firebase, cross-platform iOS & Android publishing.
• **Backend & Databases**: Node.js, Python, PHP, Supabase, PostgreSQL, MySQL, AWS S3.
• **AI & ML**: Retrieval-Augmented Generation (RAG), vector databases (Pinecone), OpenRouter, computer vision APIs (Nyckel), LLM embeddings.`;
  }

  if (q.includes("education") || q.includes("mission") || q.includes("vision")) {
    return `Albaker's central mission is to transform education through intelligent software:
*"My mission is to use technology to make quality, personalized education not just a privilege, but a fundamental right for anyone, anywhere."*
He builds adaptive LMS tools like Altarek, Solfa Academy, and AI diagnostic engines to bridge learning gaps across emerging markets.`;
  }

  return `Albaker Ahmed is a Full Stack & ML Systems Engineer currently at the African Leadership Academy. He specializes in building high-performance web applications (Next.js, React), mobile products (Flutter), and AI architectures (RAG, computer vision). Would you like to hear about his projects, his background, or how to contact him for a collaboration?`;
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { messages } = body;

    if (!messages || !Array.isArray(messages) || messages.length === 0) {
      return NextResponse.json(
        { error: "Missing messages array" },
        { status: 400 }
      );
    }

    const latestUserMessage = messages[messages.length - 1]?.content || "";

    // If OpenRouter API key is configured, query the LLM with Albaker's knowledge context
    if (process.env.OPENROUTER_API_KEY) {
      try {
        const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
          method: "POST",
          headers: {
            Authorization: `Bearer ${process.env.OPENROUTER_API_KEY}`,
            "Content-Type": "application/json",
            "X-Title": "Albaker Ahmed Portfolio Assistant",
          },
          body: JSON.stringify({
            model: process.env.OPENROUTER_MODEL || "openai/gpt-3.5-turbo",
            messages: [
              {
                role: "system",
                content: `You are Albaker Ahmed's official portfolio assistant. Answer questions concisely, professionally, and enthusiastically using this ground-truth knowledge base:\n${KNOWLEDGE_BASE}\nAlways keep answers helpful, accurate, and format with Markdown.`,
              },
              ...messages.slice(-6),
            ],
            max_tokens: 450,
            temperature: 0.7,
          }),
        });

        if (response.ok) {
          const data = await response.json();
          const reply = data?.choices?.[0]?.message?.content;
          if (reply) {
            return NextResponse.json({ reply });
          }
        }
      } catch (llmErr) {
        console.warn("OpenRouter fetch error, utilizing smart local engine:", llmErr);
      }
    }

    // Default high-performance fallback knowledge engine
    const reply = getLocalSmartResponse(latestUserMessage);
    return NextResponse.json({ reply });
  } catch (err: any) {
    console.error("Error in /api/chat:", err);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
