import type { Metadata } from "next";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import Experience from "@/components/sections/Experience";
import { experienceSection } from "@/data/experience";

export const metadata: Metadata = { title: `${experienceSection.title}, Satyam` };

export default function ExperiencePage() {
  return (
    <>
      <Nav home="/" here="experience" />
      <main><Experience full /></main>
      <Footer home="/" />
    </>
  );
}
