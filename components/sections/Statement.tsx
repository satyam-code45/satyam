import { profile } from "@/data/profile";

/* the paragraph pins to the screen; HomeEffects lights its words one by one while it is pinned */
export default function Statement() {
  const s = profile.statement, hot = new Set(s.hot);
  return (
    <section className="statement">
      <div className="stmt-track">
        <div className="stmt-pin"><div className="wrap"><p id="stmt">{s.text.split(" ").map((w, i) => <span key={i}><span className={`w${hot.has(w) ? " hot" : ""}`}>{w}</span>{" "}</span>)}</p></div></div>
      </div>
      <div className="wrap">
        <ul className="pills">{s.pills.map(([t, n]) => <li key={t}>{t} <small>{n}</small></li>)}</ul>
        <div className="three">{s.columns.map(([h, p]) => <div key={h}><h3>{h}</h3><p>{p}</p></div>)}</div>
      </div>
    </section>
  );
}
