"use client";
import { useEffect } from "react";

/* project cards and anything marked .reveal rise in as they enter: opacity 0, y 40 to rest, 80ms apart within a batch */
export default function Reveal() {
  useEffect(() => {
    let batch = 0, timer = 0;
    const io = new IntersectionObserver((es) => {
      es.filter((e) => e.isIntersecting).forEach((e) => {
        io.unobserve(e.target);
        (e.target as HTMLElement).style.transitionDelay = batch++ * 80 + "ms";
        e.target.classList.add("in");
      });
      clearTimeout(timer); timer = window.setTimeout(() => (batch = 0), 100);
    }, { rootMargin: "0px 0px -12% 0px" });
    document.querySelectorAll(".pcard, .reveal").forEach((c) => io.observe(c));
    return () => io.disconnect();
  }, []);
  return null;
}
