import Link from "next/link";
import { contributions, ossSection } from "@/data/oss";
import { pad } from "@/lib/pad";

/* merged PRs as compact rows; the homepage shows the newest 3, /open-source shows all */
export default function OpenSource({ full = false }: { full?: boolean }) {
  const shown = full ? contributions : contributions.slice(0, 3);
  return (
    <section className="oss" id="open-source">
      <div className="wrap">
        {full && <Link className="back" href="/#open-source">← back home</Link>}
        <div className="work-head">
          <h2>{ossSection.title}<sup>({pad(contributions.length)})</sup></h2>
          <p>{ossSection.intro}</p>
        </div>
        <ul className="oss-list">
          {shown.map((c) => (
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
        {!full && contributions.length > 3 && <div className="view-all"><Link href="/open-source">View all contributions <span aria-hidden="true">→</span></Link></div>}
      </div>
    </section>
  );
}
