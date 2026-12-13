"use client";
import { useEffect } from "react";
import { profile } from "@/data/profile";

const BOOT = profile.boot.lines;


/* homepage behaviour on the server-rendered markup: boot screen, scroll-lit statement,
   terminals that type in, stacking project cards, count-up numbers */
export default function HomeEffects() {
  useEffect(() => {
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const off: (() => void)[] = [];
    const on = (t: EventTarget, ev: string, fn: EventListener, o?: AddEventListenerOptions) => { t.addEventListener(ev, fn, o); off.push(() => t.removeEventListener(ev, fn)); };
    const $ = <T extends Element = HTMLElement>(s: string) => document.querySelector(s) as T;

    /* boot, once per session */
    const boot = $("#boot"), log = $("#log"), bar = $("#bar");
    let entered = false;
    const enter = () => { if (entered) return; entered = true; boot.classList.add("gone"); try { sessionStorage.setItem("booted", "1"); } catch {} };
    let seen = false; try { seen = sessionStorage.getItem("booted") === "1"; } catch {}
    if (seen) enter();
    else {
      const timers = BOOT.map(([k, v], i) => setTimeout(() => {
        const d = document.createElement("div");
        d.textContent = `[ OK ] ${k} ${".".repeat(Math.max(3, 30 - k.length))} `;
        const b = document.createElement("b"); b.textContent = v; d.appendChild(b); log.appendChild(d);
        bar.style.width = ((i + 1) / BOOT.length) * 100 + "%";
        if (i === BOOT.length - 1) timers.push(setTimeout(enter, 1800));
      }, reduce ? 0 : 600 + i * 550));
      off.push(() => timers.forEach(clearTimeout));
      on(window, "keydown", enter); on(boot, "click", enter);
    }

    /* statement: the track is taller than the screen, so the paragraph pins in full first,
       then its words light over the middle 80% of the pinned scroll */
    const track = $(".stmt-track"), words = [...document.querySelectorAll("#stmt .w")];
    const light = () => {
      const r = track.getBoundingClientRect(), run = r.height - innerHeight;
      // pinned (desktop): progress through the pinned scroll; unpinned (small screens): as the paragraph crosses the screen
      const p = run > 0 ? Math.min(1, Math.max(0, (-r.top / run - 0.08) / 0.8))
        : Math.min(1, Math.max(0, (innerHeight * 0.85 - r.top) / (r.height + innerHeight * 0.1)));
      const n = reduce ? words.length : Math.round(p * words.length);
      words.forEach((w, i) => w.classList.toggle("on", i < n));
    };
    on(window, "scroll", light, { passive: true }); on(window, "resize", light); light();

    /* terminals type in when they come on screen */
    const io = new IntersectionObserver((es) => es.forEach((e) => {
      if (!e.isIntersecting) return;
      e.target.querySelectorAll<HTMLElement>(".line").forEach((l, i) => (l.style.transitionDelay = (reduce ? 0 : i * 140) + "ms"));
      e.target.classList.add("play"); io.unobserve(e.target);
    }), { threshold: 0.35 });
    document.querySelectorAll("[data-play]").forEach((t) => io.observe(t));
    off.push(() => io.disconnect());

    /* stacking cards: as the next card rises to its sticky top, this one shrinks to .93 and dims to .55.
       A card taller than the screen sticks once its bottom is in view, so nothing on it is ever hidden. */
    const wkc = [...document.querySelectorAll<HTMLElement>(".wkc")];
    const tops: number[] = [];
    const place = () => wkc.forEach((c, i) => {
      const gap = innerWidth > 640 ? 96 : 84;
      tops[i] = Math.min(gap, innerHeight - c.offsetHeight - 16);
      c.style.top = `${tops[i]}px`;
    });
    const stack = () => {
      const vh = innerHeight;
      wkc.forEach((c, i) => {
        const inner = c.firstElementChild as HTMLElement, dim = inner.querySelector<HTMLElement>(".dim")!, next = wkc[i + 1];
        const p = !reduce && next ? Math.min(1, Math.max(0, (vh - next.getBoundingClientRect().top) / (vh - tops[i + 1]))) : 0;
        inner.style.transform = p ? `scale(${1 - 0.07 * p})` : "";
        dim.style.opacity = String(0.55 * p);
      });
    };
    const ro = new ResizeObserver(place); wkc.forEach((c) => ro.observe(c)); off.push(() => ro.disconnect());
    on(window, "resize", place); place();
    on(window, "scroll", stack, { passive: true }); on(window, "resize", stack); stack();

    /* count up, expo out over 1.6s, when 12% into the screen */
    const expo = (t: number) => (t === 1 ? 1 : 1 - Math.pow(2, -10 * t));
    const cio = new IntersectionObserver((es) => es.forEach((e) => {
      if (!e.isIntersecting) return; cio.unobserve(e.target);
      const el = e.target as HTMLElement, to = parseFloat(el.dataset.count!.replace(/,/g, "")), t0 = performance.now();
      const step = (now: number) => { const t = Math.min(1, (now - t0) / 1600); el.textContent = Math.round(to * expo(t)).toLocaleString("en-GB"); if (t < 1) requestAnimationFrame(step); };
      requestAnimationFrame(step);
    }), { rootMargin: "0px 0px -12% 0px" });
    if (!reduce) document.querySelectorAll<HTMLElement>("[data-count]").forEach((el) => { el.textContent = "0"; cio.observe(el); });
    off.push(() => cio.disconnect());

    return () => off.forEach((f) => f());
  }, []);
  return null;
}
