import Header from "@/components/layout/Header";
import SmoothScroll from "@/components/layout/SmoothScroll";
import Hero from "@/sections/hero/Hero";
import About from "@/sections/about/About";
import Work from "@/sections/work/Work";
import Services from "@/sections/services/Services";
import Skills from "@/sections/skills/Skills";
import Experience from "@/sections/experience/Experience";
import Contact from "@/sections/contact/Contact";
import Footer from "@/sections/footer/Footer";
import { footer } from "framer-motion/m";

export default function Home() {
  return (
    <>
      <SmoothScroll />
      <Header />

      <main>
        <Hero />
        <About />
        <Work />
        <Services />
        <Skills />
        <Experience />
        <Contact />
        <Footer />
      </main>

      <footer className="site-footer">
        <span>A.DEVELOPER.</span>
        <span>DESIGNED WITH INTENTION © 2026</span>
      </footer>
    </>
  );
}
