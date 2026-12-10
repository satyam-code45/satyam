"use client";
import { useState } from "react";
import { profile } from "@/data/profile";
import { gmail, mailto } from "@/lib/mail";

/* a dark headline card and a terminal that drafts the email; the company typed goes into the subject */
export default function Contact() {
  const c = profile.contact;
  const [company, setCompany] = useState(""), [copied, setCopied] = useState("copy address");
  const who = company.trim();
  const subject = c.subject + (who || c.subjectFallback);
  const lines = who ? [`Hi Satyam, I'm writing from ${who}.`, "We saw your work and would like to talk about a role."] : c.body;
  const body = lines.join(" ") + "\n\n";
  const href = gmail(subject, body);
  const copy = async () => {
    try { await navigator.clipboard.writeText(profile.email); setCopied("copied"); } catch { setCopied(profile.email); }
    setTimeout(() => setCopied("copy address"), 1800);
  };
  return (
    <section className="cta" id="contact">
      <div className="wrap cta-grid">
        <div className="cta-card">
          <svg className="chev" aria-hidden="true"><defs><pattern id="zz" width="56" height="28" patternUnits="userSpaceOnUse"><path d="M0 0h7v7h7v7h7v7h7v-7h7v-7h7v-7h7v-0" fill="none" strokeWidth="1.2" /></pattern></defs><rect width="100%" height="100%" fill="url(#zz)" /></svg>
          <h2>{c.headline}<em>{c.accent}</em></h2>
          <div className="cta-foot">
            <a className="pill-btn orange" href={href} target="_blank" rel="noopener">Write to me <span aria-hidden="true">→</span></a>
            <div className="cta-now mono"><b><i aria-hidden="true" />{profile.available}</b><span>{profile.email}</span></div>
          </div>
        </div>
        <div className="term cta-term" data-play>
          <div className="scan" />
          <div className="term-in">
            <div className="t-head"><span>NEW MESSAGE</span><span>draft</span></div>
            <div className="line">to: <span className="ok">{profile.email}</span></div>
            <label className="line ct-sub">subject: {c.subject}<input value={company} onChange={(e) => setCompany(e.target.value)} placeholder="your company" maxLength={40} autoComplete="organization" spellCheck={false} /></label>
            <div className="line ct-rule" />
            {lines.map((l, i) => <div className="line" key={i}>{l}</div>)}
            <div className="line ct-rule" />
            {c.facts.map(([k, v]) => <div className="line" key={k}>[ OK ] {k} {".".repeat(Math.max(3, 14 - k.length))} <span className="ok">{v}</span></div>)}
            <div className="line ct-acts"><a className="pill-btn orange" href={href} target="_blank" rel="noopener">Send it <span aria-hidden="true">↗</span></a><button className="ct-copy" type="button" onClick={copy}>{copied}</button><a className="ct-copy" href={mailto(subject, body)}>other mail app</a></div>
          </div>
        </div>
      </div>
    </section>
  );
}
