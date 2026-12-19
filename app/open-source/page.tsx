import type { Metadata } from "next";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import OpenSource from "@/components/sections/OpenSource";
import { ossSection } from "@/data/oss";

export const metadata: Metadata = { title: `${ossSection.title}, Satyam` };

export default function OpenSourcePage() {
  return (
    <>
      <Nav home="/" here="open-source" />
      <main className="oss-page"><OpenSource full /></main>
      <Footer home="/" />
    </>
  );
}
