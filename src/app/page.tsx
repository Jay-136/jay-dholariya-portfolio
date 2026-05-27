import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Skills from "@/components/sections/Skills";
import Experience from "@/components/sections/Experience";
import Projects from "@/components/sections/Projects";
import Contact from "@/components/sections/Contact";
import Stats from "@/components/sections/Stats";
import TechMarquee from "@/components/sections/TechMarquee";
import Education from "@/components/sections/Education";

import MouseGlow from "@/components/effects/MouseGlow";

export default function Home() {
  return (
    <main className="relative overflow-hidden">

      <MouseGlow />

      <Navbar />

      <Hero />

      <TechMarquee />

      <About />

      <Stats />

      <Skills />

      <Education />

      <Experience />

      <Projects />

      <Contact />

      <Footer />

    </main>
  );
}