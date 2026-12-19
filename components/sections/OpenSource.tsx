import { contributions, ossSection } from "@/data/oss";
import { pad } from "@/lib/pad";

/* merged PRs as compact rows, so the list can grow without taking over the page */
export default function OpenSource() {
  return (
    <section className="oss" id="open-source">
      <div className="wrap">
        <div className="work-head">
          <h2>{ossSection.title}<sup>({pad(contributions.length)})</sup></h2>
          <p>{ossSection.intro}</p>
        </div>
        <ul className="oss-list">
          {contributions.map((c) => (
            <li key={c.url}>
              <a href={c.url} target="_blank" rel="noopener">
                <span className="oss-repo"><i aria-hidden="true" />{c.repo}</span>
                <span className="oss-stars">★ {c.stars}</span>
                <span className="oss-title">{c.title}</span>
                <span className="oss-when">#{c.pr} · {c.merged} <b aria-hidden="true">↗</b></span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
