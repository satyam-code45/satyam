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
            <div className="cv">
              <strong>{profile.name}</strong>
              <small>{h.cardLine}</small>
              <a href={resume.pdf} download>Download CV <span aria-hidden="true">↓</span></a>
            </div>
            <div className="avail"><i aria-hidden="true" />{h.availTag}</div>
          </aside>
        </div>
      </div>
    </section>
  );
}
