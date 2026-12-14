# satyam

My portfolio. Next.js 16 (App Router, TypeScript), static, no backend.

- `npm run dev` to work on it, `npm run build` to check it builds.
- **All content is in `data/`**: `profile.ts` (name, email, links), `experience.ts` (one entry per company), `projects.ts`, `resume.ts` (résumé rows).
- New project: screenshot the live site at 1440x900, save it as `public/projects/<slug>.jpg`, add an entry in `data/projects.ts`. `featured: true` puts it in the homepage three.
- `public/resume.pdf` is the CV behind every Download CV button; `public/resume-preview.jpg` is its first page.
