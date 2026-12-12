import type { Metadata } from "next";
import Link from "next/link";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import Reveal from "@/components/Reveal";
import { projects, projectsSection } from "@/data/projects";
import { pad } from "@/lib/pad";

export const metadata: Metadata = { title: `${projectsSection.allTitle}, Satyam` };

export default function Projects() {
  return (
    <>
      <Nav home="/" />
      <main className="all">
        <div className="wrap">
          <Link className="back" href="/#projects">← back home</Link>
          <div className="work-head">
            <h2>{projectsSection.allTitle}<sup>({pad(projects.length)})</sup></h2>
            <p>{projectsSection.allIntro}</p>
          </div>
          <div className="pgrid">
            {projects.map((p) => (
              <article className="pcard" key={p.slug}>
                <a className="shot" href={p.live} tabIndex={-1}><img src={p.image} style={{ objectPosition: p.focus }} alt={`${p.name}, the live site`} loading="lazy" /></a>
                <div className="pcard-tx">
                  <h2>{p.name}</h2>
                  <div className="sub">{p.stack}</div>
                  <p>{p.desc}</p>
                  <ul className="chips">{p.tags.map((t) => <li key={t}>{t}</li>)}</ul>
                  <div className="acts">{p.source && <a className="src" href={p.source}>Source</a>}<a href={p.live}>Open it ↗</a></div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </main>
      <Footer home="/" />
      <Reveal />
    </>
  );
}
