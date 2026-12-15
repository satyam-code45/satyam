import BlockStack from "@/components/BlockStack";
import { profile } from "@/data/profile";
import { resume } from "@/data/resume";

export default function Hero() {
  const h = profile.hero;
  return (
    <section className="hero">
      <div className="wrap">
        <div className="screen">
          <div className="scan" />
          <div className="hero-left">
            <div>
              <div className="tag">{h.tag}</div>
              <div className="name" aria-hidden="true">{h.big}<span>{h.outline}</span></div>
            </div>
            <BlockStack />
            <div className="hero-foot">
              <a className="pill-btn" href="#experience">See the work <span aria-hidden="true">→</span></a>
              <a className="ghost" href="#contact">Get in touch</a>
            </div>
          </div>
          <aside className="hero-right">
            <h1>{h.headline.before}<em>{h.headline.accent}</em>{h.headline.after}</h1>
            <ul className="ticks">{h.ticks.map((t) => <li key={t}>{t}</li>)}</ul>
            <div className="hero-links">
              <a href={profile.links.LinkedIn} target="_blank" rel="noopener noreferrer"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45z"/></svg>LinkedIn <span aria-hidden="true">↗</span></a>
              <a href={profile.links.GitHub} target="_blank" rel="noopener noreferrer"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 .3a12 12 0 0 0-3.8 23.38c.6.12.83-.26.83-.57v-2.23c-3.34.73-4.03-1.42-4.03-1.42-.55-1.39-1.33-1.76-1.33-1.76-1.09-.74.08-.73.08-.73 1.2.09 1.84 1.24 1.84 1.24 1.07 1.83 2.81 1.3 3.5 1 .1-.78.42-1.31.76-1.61-2.67-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.14-.3-.54-1.52.1-3.18 0 0 1-.32 3.3 1.23a11.5 11.5 0 0 1 6 0c2.28-1.55 3.29-1.23 3.29-1.23.64 1.66.24 2.88.12 3.18a4.65 4.65 0 0 1 1.23 3.22c0 4.61-2.8 5.63-5.48 5.92.42.36.81 1.1.81 2.22v3.29c0 .32.21.69.82.57A12 12 0 0 0 12 .3"/></svg>GitHub <span aria-hidden="true">↗</span></a>
            </div>
            <div className="cv">
              <strong>{profile.name}</strong>
              <small>{h.cardLine}</small>
              <a className="cv-dl" href={resume.pdf} download>Download CV <span aria-hidden="true">↓</span></a>
            </div>
            <div className="avail"><i aria-hidden="true" />{h.availTag}</div>
          </aside>
        </div>
      </div>
    </section>
  );
}
