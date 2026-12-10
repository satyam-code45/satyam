import { profile } from "@/data/profile";

const q = (subjectKey: string, subject = "", body = "") =>
  [subject && `${subjectKey}=${encodeURIComponent(subject)}`, body && `body=${encodeURIComponent(body)}`].filter(Boolean).map((p) => "&" + p).join("");

/* Gmail's compose page: a plain web link, so it always opens in a new tab (mailto can't) */
export const gmail = (subject?: string, body?: string) => `https://mail.google.com/mail/?view=cm&fs=1&to=${profile.email}${q("su", subject, body)}`;
/* for people on Outlook, Apple Mail etc. */
export const mailto = (subject?: string, body?: string) => `mailto:${profile.email}?${q("subject", subject, body).slice(1)}`;
