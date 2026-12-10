import type { Metadata } from "next";
import { Anton, Instrument_Sans, JetBrains_Mono, VT323, Inter } from "next/font/google";
import "./globals.css";

const anton = Anton({ weight: "400", subsets: ["latin"], variable: "--f-anton" });
const sans = Instrument_Sans({ subsets: ["latin"], variable: "--f-sans" });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--f-mono" });
const vt = VT323({ weight: "400", subsets: ["latin"], variable: "--f-vt" });
const inter = Inter({ subsets: ["latin"], variable: "--f-inter" });

export const metadata: Metadata = {
  title: "Satyam, software engineer",
  icons: { icon: "/icon.svg" }, // favicon lives in public/icon.svg
  description: "Satyam builds Go backends, AI tools and web apps. Software Developer Intern at Travafa, B.Tech CSE at IIIT Bhagalpur.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html data-scroll-behavior="smooth" lang="en" suppressHydrationWarning className={[anton, sans, mono, vt, inter].map((f) => f.variable).join(" ")}>
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
