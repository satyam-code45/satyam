import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import HomeEffects from "@/components/HomeEffects";
import Boot from "@/components/sections/Boot";
import Hero from "@/components/sections/Hero";
import Statement from "@/components/sections/Statement";
import Experience from "@/components/sections/Experience";
import Projects from "@/components/sections/Projects";
import OpenSource from "@/components/sections/OpenSource";
import Resume from "@/components/sections/Resume";
import Contact from "@/components/sections/Contact";

/* the homepage, top to bottom; all text lives in data/ */
export default function Home() {
  return (
    <>
      <Boot />
      <Nav />
      <main id="top">
        <Hero />
        <Statement />
        <Experience />
        <Projects />
        <OpenSource />
        <Resume />
        <Contact />
      </main>
      <Footer />
      <HomeEffects />
    </>
  );
}
