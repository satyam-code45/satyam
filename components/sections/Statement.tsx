import { profile } from "@/data/profile";

/* HomeEffects lights the words one by one as the paragraph scrolls up */
export default function Statement() {
  const s = profile.statement, hot = new Set(s.hot);
  return (
    <section className="statement">
      <div className="wrap">
        <p id="stmt">{s.text.split(" ").map((w, i) => <span key={i}><span className={`w${hot.has(w) ? " hot" : ""}`}>{w}</span>{" "}</span>)}</p>
        <ul className="pills">{s.pills.map(([t, n]) => <li key={t}>{t} <small>{n}</small></li>)}</ul>
        <div className="three">{s.columns.map(([h, p]) => <div key={h}><h3>{h}</h3><p>{p}</p></div>)}</div>
      </div>
    </section>
  );
}
