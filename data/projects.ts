/* Newest first. The first 3 with featured: true show on the homepage; all show on /projects.
   image: path inside public/ (drop a screenshot, about 1600x960, in public/projects/ and write "/projects/<file>"). Any jpg/png/webp works. */
export type Project = {
  slug: string; name: string; image: string; featured?: boolean; stack: string; desc: string; tags: string[];
  stat?: { n: string; l: string }; live: string; source?: string; focus?: string; // focus: CSS object-position when the frame crops the shot // no source = private repo
};

export const projects: Project[] = [
  { slug: "crossread", name: "Crossread", image: "/projects/crossread.jpg", focus: "right top", featured: true, stack: "Go · pgvector · River · Next.js",
    desc: "An agent that answers questions across Jira, Notion and Gmail with citations. One Go binary, one Postgres. Every write waits for a human.",
    tags: ["Agent loop", "RAG", "Evals"], stat: { n: "16", l: "tools, 7 gated behind approval" },
    live: "https://crossread-app.vercel.app/", source: "https://github.com/satyam-code45/crossread" },
  { slug: "drawlet", name: "Drawlet", image: "/projects/drawlet.jpg", focus: "right top", featured: true, stack: "Next.js · WebSockets · Postgres · OpenAI",
    desc: "A shared whiteboard with an assistant that draws. Share a room code and sketch together live; ask for a system diagram and it lays one out for you to accept or tweak.",
    tags: ["Realtime", "Canvas engine", "AI diagrams"],
    live: "https://drawlet.vercel.app/", source: "https://github.com/satyam-code45/drawlet" },
  { slug: "nexusai", name: "NexusAI", image: "/projects/nexusai.jpg", featured: true, stack: "Next.js · LangGraph · Pinecone · MongoDB",
    desc: "Ask your papers, videos and web pages anything. A manager agent hands work to planner, retriever and research agents, with live co-editing.",
    tags: ["Multi-agent", "RAG", "Yjs"], stat: { n: "40", l: "API routes" },
    live: "https://nexusai-psi-eight.vercel.app/", source: "https://github.com/satyam-code45/nexusai" },
  { slug: "blitz", name: "Blitz", image: "/projects/blitz.jpg", stack: "Next.js · tRPC · Prisma · Inngest",
    desc: "An AI website builder that goes from chat prompts to live code in seconds.", tags: ["AI codegen", "Background jobs"],
    live: "https://blitz-alpha-three.vercel.app/", source: "https://github.com/satyam-code45/blitz" },
  { slug: "multimart", name: "Multimart", image: "/projects/multimart.jpg", stack: "Next.js · Payload CMS · tRPC",
    desc: "A digital product marketplace with multi-tenant stores, inspired by Gumroad.", tags: ["Multi-tenant", "Marketplace"],
    live: "https://multimart-neon.vercel.app/", source: "https://github.com/satyam-code45/multimart" },
  { slug: "workwave", name: "WorkWave", image: "/projects/workwave.jpg", stack: "Next.js · Prisma · Vercel",
    desc: "A job board with modern authentication, automated workflows and payments.", tags: ["Job board", "Auth", "Payments"],
    live: "https://workwave-phi.vercel.app/", source: "https://github.com/satyam-code45/workwave" },
  { slug: "techtok", name: "TechTok", image: "/projects/techtok.jpg", stack: "Next.js · Prisma · PostgreSQL",
    desc: "Real-time conversations with AI personas of tech YouTubers, powered by OpenAI and Gemini.", tags: ["LLM chat", "Personas"],
    live: "https://techtok.vercel.app/", source: "https://github.com/satyam-code45/techtok" },
];

export const projectsSection = {
  title: "Projects", intro: "Things I built on my own time. Every one is live; click through.",
  allTitle: "All projects", allIntro: "Everything I have built on my own time, newest first. Each card links to the live site and the source.",
};
