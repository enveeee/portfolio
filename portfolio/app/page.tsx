import About from "@/components/About";
import Blog from "@/components/Blog";
import Certifications from "@/components/Certifications";
import Contact from "@/components/Contact";
import Experience from "@/components/Experience";
import Hero from "@/components/Hero";
import Navbar from "@/components/Navbar";
import ParticleBackground from "@/components/ParticleBackground";
import Projects from "@/components/Projects";
import Research from "@/components/Research";
import Skills from "@/components/Skills";

export default function Home() {
  return (
    <main className="relative">
      <ParticleBackground />
      <Navbar />
      <Hero />
      <About />
      <Skills />
      <Experience />
      <Projects />
      <Research />
      <Certifications />
      <Blog />
      <Contact />
      <footer className="relative z-10 text-center py-8 border-t border-[var(--glass-border)] font-mono text-xs text-[var(--gray)] tracking-widest">
        Designed & built by Sanskruti Varade · 2026
      </footer>
    </main>
  );
}