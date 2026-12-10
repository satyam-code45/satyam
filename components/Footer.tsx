"use client";
import { useEffect, useRef } from "react";
import Link from "next/link";
import { profile } from "@/data/profile";
import { gmail } from "@/lib/mail";
import { experience } from "@/data/experience";
import { projects } from "@/data/projects";

const Arrow = () => (
  <svg viewBox="0 0 13 13"><path d="M1 6.5h11M7 1.5l5 5-5 5" fill="none" stroke="currentColor" strokeWidth="1.6" /></svg>
);

/* big email, link columns, and a giant name whose letters thicken under the pointer */
export default function Footer({ home = "" }: { home?: string }) {
  const ft = useRef<HTMLElement>(null), word = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const w = word.current!, f = ft.current!, letters = [...w.children] as HTMLElement[];
    const fit = () => {
      const p = w.parentElement!, cs = getComputedStyle(p);
      const inner = p.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
      w.style.setProperty("--fw", "100px");
      w.style.setProperty("--fw", (100 * inner * 0.9) / w.scrollWidth + "px"); // 10% slack for the heavy letters
    };
    fit(); addEventListener("resize", fit); document.fonts?.ready.then(fit);
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return () => removeEventListener("resize", fit);
    const set = (x: number | null) => {
      const r = w.getBoundingClientRect();
      letters.forEach((l) => {
        const b = l.getBoundingClientRect(), d = (b.left + b.width / 2 - r.left) / r.width - (x ?? 0);
        l.style.setProperty("--w", x == null ? "500" : String(Math.round(200 + 700 * Math.exp(-(d * d) / (2 * 0.16 * 0.16)))));
      });
    };
    const move = (e: PointerEvent) => { const r = w.getBoundingClientRect(); set((e.clientX - r.left) / r.width); };
    const leave = () => set(null);
    f.addEventListener("pointermove", move); f.addEventListener("pointerleave", leave);
    return () => { removeEventListener("resize", fit); f.removeEventListener("pointermove", move); f.removeEventListener("pointerleave", leave); };
  }, []);

  const now = experience[0];
  const cols: [string, [string, string][]][] = [
    ["Site", [["Experience", `${home}#experience`], ["Projects", "/projects"], ["Résumé", `${home}#resume`], ["Contact", `${home}#contact`]]],
    ["Projects", projects.filter((p) => p.featured).map((p) => [p.name, p.live])],
    ["Follow", Object.entries(profile.links)],
  ];

  return (
    <footer className="ft" ref={ft}>
      <div className="wrap">
        <div className="ft-hi">
          <div className="ft-mail">
            <span className="mono">Say hello</span>
            <a className="ft-big" href={gmail()} target="_blank" rel="noopener">{profile.email}<span className="ft-ar" aria-hidden="true"><Arrow /><Arrow /></span></a>
          </div>
          <div className="ft-now"><p><i aria-hidden="true" />{profile.available}</p><p className="mono">{profile.location}</p></div>
        </div>
        <nav className="ft-cols" aria-label="Footer">
          {cols.map(([h, items]) => (
            <div key={h}><h4>{h}</h4><ul>{items.map(([t, u]) => <li key={t}>{u.startsWith("/") ? <Link href={u}>{t}</Link> : <a href={u}>{t}</a>}</li>)}</ul></div>
          ))}
          <div><h4>Now</h4><p>{now.role} at {now.company}.</p></div>
        </nav>
        <p className="ft-word" aria-hidden="true" ref={word}>{[...profile.name].map((c, i) => <span key={i}>{c}</span>)}</p>
        <div className="ft-bot">
          <span>© 2026 {profile.name}. Software engineer.</span>
          <nav aria-label="Legal">
            {Object.entries(profile.links).map(([t, u]) => <a key={t} href={u}>{t}</a>)}
            <button type="button" className="ft-top" onClick={() => scrollTo({ top: 0, behavior: "smooth" })}>Back to top <span aria-hidden="true">↑</span></button>
          </nav>
        </div>
      </div>
    </footer>
  );
}
