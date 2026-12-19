/* Merged pull requests to other people's projects, newest first. Add one line per merged PR. */
export type Contribution = { repo: string; stars: string; pr: number; title: string; merged: string; url: string };

export const contributions: Contribution[] = [
  { repo: "MHSanaei/3x-ui", stars: "51k", pr: 7672, title: "Dropped two unused database indexes that blocked fast in-place updates on Postgres", merged: "Dec 2026", url: "https://github.com/MHSanaei/3x-ui/pull/7672" },
  { repo: "MHSanaei/3x-ui", stars: "51k", pr: 7673, title: "Removed a Sing-box import button that handed sing-box a profile it cannot read", merged: "Dec 2026", url: "https://github.com/MHSanaei/3x-ui/pull/7673" },
  { repo: "FlowiseAI/Flowise", stars: "55k", pr: 4729, title: "Made disabled tags readable in dark mode", merged: "Jun 2025", url: "https://github.com/FlowiseAI/Flowise/pull/4729" },
];

export const ossSection = { title: "Open source", intro: "Fixes I got merged into other people's projects." };
