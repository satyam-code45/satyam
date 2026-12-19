"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { profile } from "@/data/profile";
import { gmail } from "@/lib/mail";

const LINKS = [["experience", "Experience"], ["projects", "Projects"], ["open-source", "Open source"], ["resume", "Résumé"], ["contact", "Contact"]];

/* floating pill, always on top; marks the section on screen */
const PAGES: Record<string, string> = { projects: "/projects", experience: "/experience", "open-source": "/open-source" };

export default function Nav({ home = "", here = "projects" }: { home?: string; here?: string }) {
  const [active, setActive] = useState(home ? here : "");
  useEffect(() => {
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && setActive(e.target.id)), { rootMargin: "-45% 0px -50% 0px" });
    if (!home) document.querySelectorAll("main section[id]").forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, [home]);
  return (
    <header className="nav">
      <div className="wrap">
        <div className="nav-in">
          <Link className="brand" href={home || "#top"}><i aria-hidden="true" />{profile.name}</Link>
          <nav aria-label="Main">
            {LINKS.map(([id, label]) => {
              const href = home && PAGES[id] ? PAGES[id] : `${home}#${id}`;
              return <Link key={id} className={`h${active === id ? " on" : ""}`} href={href} aria-current={active === id ? "location" : undefined}>{label}</Link>;
            })}
            <details className="menu">
              <summary>Menu</summary>
              <div onClick={(e) => e.currentTarget.parentElement?.removeAttribute("open")}>
                {LINKS.map(([id, label]) => (
                  <Link key={id} href={home && PAGES[id] ? PAGES[id] : `${home}#${id}`}>{label}</Link>
                ))}
              </div>
            </details>
            <a className="pill-btn" href={gmail()} target="_blank" rel="noopener">Email me <span aria-hidden="true">→</span></a>
          </nav>
        </div>
      </div>
    </header>
  );
}
