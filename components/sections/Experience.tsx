import { experience, experienceSection } from "@/data/experience";
import { pad } from "@/lib/pad";

export default function Experience() {
  return (
    <section className="exp" id="experience">
      <div className="wrap">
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
                <p className="jsum">{e.summary}</p>
                {e.highlights?.length ? <ul className="stats">{e.highlights.map((h) => <li key={h.l}><b data-count={h.n}>{h.n}</b><span>{h.l}</span></li>)}</ul> : null}
                {e.work?.length ? <><h4 className="jwh">What I did</h4><ol className="jwork">{e.work.map((w) => <li key={w}>{w}</li>)}</ol></> : null}
                <ul className="jstack">{e.stack.map((t) => <li key={t}>{t}</li>)}</ul>
              </article>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
