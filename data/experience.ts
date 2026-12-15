/* One entry per company, newest first.
   current: true marks the role you hold now (green dot, "Now" row in the résumé).
   highlights (up to 3 big numbers) and work (bullet points) are optional. */
export type Experience = {
  company: string; role: string; dates: string; where: string; summary: string; short?: string; stack: string[];
  current?: boolean; highlights?: { n: string; l: string }[]; work?: string[];
};

export const experience: Experience[] = [
  {
    company: "Travafa", role: "Software Developer Intern", dates: "Oct 2025 – now", where: "Remote",
    summary: "Backend work for a travel platform. I audited how payments moved across three codebases, helped build the Go service that replaced them, and own the blog pipeline in a Go content service.",
    short: "Backend work for a travel platform: payments, a Go service and the blog pipeline in a Go content service.",
    stack: ["Go", "gRPC", "Django", "Next.js", "Flutter", "GCP", "PostgreSQL", "Pub/Sub"],
    current: true,
    work: [
      "Audited payment handling across 3 codebases and found ghost captures, float money and a fee bug. The founder moved a central payment service to the front of the roadmap.",
      "Built that Go/gRPC service with 2 engineers: subscription lifecycle with idempotent charges under row locks, HMAC-verified webhooks and a transactional outbox.",
      "Wrote the spec for a closed-loop wallet that keeps real money and promo credit in two separate FIFO ledgers.",
      "Own the blog half of a Go content service on Cloud Run: Gemini drafts under a daily spend cap, Pub/Sub AI review and 8 scheduled jobs.",
      "Delivered the Trip-Helper marketplace in Django REST: 25 models, payouts across 16 regions and 5 methods.",
      "Encrypted Aadhaar, PAN and bank details with per-record keys, and closed every security issue in an 82-item QA audit.",
    ],
    highlights: [
      { n: "12", l: "RPCs in the Go payment service I helped build" },
      { n: "1,250", l: "tests I wrote for the content service's blog pipeline" },
      { n: "37", l: "audit findings fixed, all 10 security ones" },
    ],
  },
];

export const experienceSection = { title: "Experience", intro: "Where I have worked, newest first.", more: "Full experience" };
