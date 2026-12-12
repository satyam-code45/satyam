import Link from "next/link";
import { projects, projectsSection } from "@/data/projects";
import { pad } from "@/lib/pad";

/* the homepage three, as stacking cards (HomeEffects scales and dims them on scroll) */
export default function Projects() {
  const featured = projects.filter((p) => p.featured).slice(0, 3);
  return (
    <section className="work" id="projects">
      <div className="wrap">
        <div className="work-head">
          <h2>{projectsSection.title}<sup>({pad(projects.length)})</sup></h2>
          <p>{projectsSection.intro}</p>
        </div>
        <div className="stack">
          {featured.map((p, i) => (
            <article className="wkc" key={p.slug}>
              <div className={`case${i % 2 ? " dark" : ""}`}>
                <div className="case-text">
                  <div className="case-meta"><span>{pad(i + 1)} / {pad(featured.length)}</span><span>Personal · live</span></div>
                  <h3>{p.name}</h3>
                  <div className="sub">{p.stack}</div>
                  <p className="d">{p.desc}</p>
                  <ul className="chips">{p.tags.map((t) => <li key={t}>{t}</li>)}</ul>
                  <div className="case-foot">
                    {p.stat ? <div><div className="big" data-count={p.stat.n}>{p.stat.n}</div><small>{p.stat.l}</small></div> : <div />}
                    <div className="acts">{p.source && <a className="src" href={p.source}>Source</a>}<a href={p.live}>Open it <span aria-hidden="true">↗</span></a></div>
                  </div>
                </div>
                <a className="shot" href={p.live} tabIndex={-1}><img src={p.image} style={{ objectPosition: p.focus }} alt={`${p.name}, the live site`} loading="lazy" /></a>
                <i className="dim" aria-hidden="true" />
              </div>
            </article>
          ))}
        </div>
        <div className="view-all"><Link href="/projects">View all projects <span aria-hidden="true">→</span></Link></div>
      </div>
    </section>
  );
}
