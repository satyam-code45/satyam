import Link from "next/link";
import { experience, experienceSection } from "@/data/experience";
import { pad } from "@/lib/pad";

/* homepage: a short card per company with a link to /experience; full: every detail */
export default function Experience({ full = false }: { full?: boolean }) {
  return (
    <section className="exp" id="experience">
      <div className="wrap">
        {full && <Link className="back" href="/#experience">← back home</Link>}
        <div className="exp-head">
          <h2>{experienceSection.title}<sup>({pad(experience.length)})</sup></h2>
          <p>{experienceSection.intro}</p>
        </div>
        <ol className="tl">
          {experience.map((e) => (
            <li key={e.company} className={`job${e.current ? " now" : ""}`}>
              <div className="rail"><b>{e.dates}</b>{e.where}</div>
              <article className="jcard">
                <div className="scan" />
                <div className="jtop">
                  <div><h3>{e.company}</h3><div className="role">{e.role}</div></div>
                  {e.current && <span className="badge"><i aria-hidden="true" />Current role</span>}
                </div>
                <p className="jsum">{full ? e.summary : e.short ?? e.summary}</p>
                {e.highlights?.length ? <ul className="stats">{e.highlights.map((h) => <li key={h.l}><b data-count={h.n}>{h.n}</b><span>{h.l}</span></li>)}</ul> : null}
                {full && e.work?.length ? <><h4 className="jwh">What I did</h4><ol className="jwork">{e.work.map((w) => <li key={w}>{w}</li>)}</ol></> : null}
                {full && <ul className="jstack">{e.stack.map((t) => <li key={t}>{t}</li>)}</ul>}
                {!full && <div className="view-all jmore"><Link href="/experience">{experienceSection.more} <span aria-hidden="true">→</span></Link></div>}
              </article>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
