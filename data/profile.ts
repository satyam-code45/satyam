/* Who you are, and every piece of homepage copy that is not experience, projects or résumé. */
export const profile = {
  name: "Satyam",
  email: "satyam45.dev@gmail.com",
  available: "Open to SDE roles from June 2027",
  location: "Based in India, working remote",
  links: {
    GitHub: "https://github.com/satyam-code45",
    LinkedIn: "https://linkedin.com/in/satyam-code45",
    LeetCode: "https://leetcode.com/u/satyam-code45/",
  } as Record<string, string>,

  /* intro screen, shown once per tab */
  boot: {
    title: "SATYAM.SYS",
    sub: "SOFTWARE ENGINEER · GO · INDIA",
    lines: [
      ["grpc.service", "12 rpcs"], ["ignite.tests", "1,250 written"], ["security.findings", "0 open"],
      ["cortex.agent", "16 tools"], ["projects.live", "7"], ["cgpa", "8.68"], ["mounting portfolio", "4 / 4"],
    ] as [string, string][],
  },

  hero: {
    tag: "SOFTWARE ENGINEER · GO · AI · WEB",
    big: "SATYAM", outline: "BUILDS",
    headline: { before: "Hi, I'm Satyam. I build ", accent: "backend services", after: ", AI tools and the web apps around them." },
    ticks: ["Go and gRPC services on GCP", "AI agents and RAG apps", "Full-stack apps in Next.js"],
    cardLine: "Software Developer Intern at Travafa · B.Tech CSE, IIIT Bhagalpur",
    availTag: "OPEN TO SDE ROLES · FROM JUNE 2027",
  },

  statement: {
    text: "Retries happen. Jobs fail at night. Things break when nobody is watching. I write the code that keeps them working.",
    hot: ["watching.", "working."], // words lit in amber
    pills: [["Go", "services, Ignite"], ["gRPC", "12 RPCs"], ["Django REST", "marketplace"], ["Next.js", "web app"], ["Flutter", "mobile"], ["PostgreSQL", "pgvector"], ["GCP Pub/Sub", "Cloud Run"]] as [string, string][],
    columns: [
      ["What I do", "Backend services, AI tools and full-stack web apps, with the tests and design docs to go with them."],
      ["Where", "Travafa since October 2025, remote from India. Final year at IIIT Bhagalpur, CGPA 8.68."],
      ["What you get", "Code with tests that fail for the right reason, and design docs before the code."],
    ] as [string, string][],
  },

  contact: {
    headline: "Your next project starts with ", accent: "one short email.",
    subject: "Role at ", subjectFallback: "our team",
    body: ["Hi Satyam, we saw your work", "and would like to talk about a role."],
    facts: [["roles", "SDE, 6-month internship"], ["from", "June 2027"], ["where", "India, remote"]] as [string, string][],
  },
};
