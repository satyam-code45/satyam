import { resume } from "@/data/resume";
import { experience } from "@/data/experience";
import { profile } from "@/data/profile";

export default function Resume() {
  const rows: { label: string; title: string; detail?: string; when?: string }[] = [
    ...experience.map((e, i) => ({ label: i === 0 && e.current ? "Now" : "Before", title: `${e.role}, ${e.company}`, detail: e.summary, when: e.dates })),
    ...resume.education.map((e) => ({ label: "Education", ...e })),
    ...resume.more,
  ];
  return (
    <section className="resume" id="resume">
      <div className="wrap">
        <div className="work-head"><h2>{resume.title}</h2><p>{resume.intro}</p></div>
        <div className="cv-grid">
          <div className="cv-card">
            <span className="mono">{profile.name}</span>
            <a className="cv-peek" href={resume.pdf} target="_blank" rel="noopener" aria-label="Open the résumé PDF"><img src={resume.preview} alt="Page one of the résumé" /></a>
            <p className="cv-pitch">{resume.pitch}</p>
            <div className="cv-acts">
              <a className="pill-btn orange" href={resume.pdf} download>Download CV <span aria-hidden="true">↓</span></a>
              <a className="ghost" href={resume.pdf} target="_blank" rel="noopener">View in browser</a>
            </div>
            <span className="mono cv-meta">{resume.meta}</span>
          </div>
          <dl className="cv-rows">
            {rows.map((r) => (
              <div className="cv-row" key={r.label + r.title}>
                <dt>{r.label}</dt>
                <dd><div className="cv-t"><h3>{r.title}</h3>{r.when && <span>{r.when}</span>}</div>{r.detail && <p>{r.detail}</p>}</dd>
              </div>
            ))}
            <div className="cv-row">
              <dt>Certified</dt>
              <dd className="certs">
                {resume.certificates.map((c) => (
                  <a key={c.pdf} className="cert" href={c.pdf} target="_blank" rel="noopener">
                    <img src={c.image} alt={`${c.title} certificate`} width={936} height={663} loading="lazy" />
                    <span className="cv-t"><h3>{c.title}</h3><span>{c.issued}</span></span>
                  </a>
                ))}
              </dd>
            </div>
            <div className="cv-row"><dt>Tools</dt><dd><ul className="chips">{resume.tools.map((t) => <li key={t}>{t}</li>)}</ul></dd></div>
          </dl>
        </div>
      </div>
    </section>
  );
}
