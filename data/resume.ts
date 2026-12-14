/* The résumé section. Its "Now" and "Before" rows come from data/experience.ts. */
export const resume = {
  title: "My résumé", intro: "The short version: experience, education and tools, on one page.",
  pitch: "Software engineer working across Go backends, AI tools and web apps.",
  pdf: "/resume.pdf", preview: "/resume-preview.jpg", // preview: page 1 of the PDF as an image; redo it when the PDF changes
  meta: "PDF · 1 page · India",
  education: [{ title: "B.Tech, Computer Science and Engineering", detail: "IIIT Bhagalpur, CGPA 8.68.", when: "Graduating Jun 2027" }],
  more: [
    { label: "Open source", title: "FlowiseAI", detail: "Merged a pull request improving dark-mode UI consistency." },
  ],
  // shown as thumbnails that open the PDF; image = page 1 of the PDF (pdftoppm -r 80 -jpeg); credly = public badge page, shown as "Verify on Credly" when set
  certificates: [
    { title: "ServiceNow Certified Application Developer (CAD)", issued: "Jun 2026", pdf: "/certificates/servicenow-cad.pdf", image: "/certificates/servicenow-cad.jpg", credly: "https://www.credly.com/badges/b8f4c583-51c3-4ac6-b304-d1aa8fec3a50/public_url" },
    { title: "ServiceNow Certified System Administrator (CSA)", issued: "Jun 2026", pdf: "/certificates/servicenow-csa.pdf", image: "/certificates/servicenow-csa.jpg", credly: "https://www.credly.com/badges/6e593f92-48f0-4053-aaa2-9f0c00622fd9/public_url" },
  ],
  tools: ["Go", "gRPC", "Django", "PostgreSQL", "Redis", "GCP Pub/Sub", "Docker", "Next.js", "Flutter", "TypeScript"],
};
