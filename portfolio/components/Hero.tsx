"use client";
import { motion } from "framer-motion";

const fadeUp = (delay: number) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.8, delay, ease: "easeOut" },
});

export default function Hero() {
  return (
    <section id="hero" className="relative z-10 min-h-screen flex flex-col justify-center px-32 pt-32 pb-16">
      <motion.p {...fadeUp(0.3)}
        className="text-xs tracking-[0.2em] uppercase mb-6"
        style={{ fontFamily: "var(--font-mono)", color: "var(--purple)" }}>
        // Engineer. Researcher. Zero Mediocrity.
      </motion.p>

      <motion.h1 {...fadeUp(0.5)}
        className="leading-[0.95] tracking-tight"
        style={{ fontFamily: "var(--font-syne)", fontSize: "clamp(3.5rem, 8vw, 7rem)", fontWeight: 800 }}>
        Sanskruti
        <span className="block"
          style={{ background: "linear-gradient(135deg, var(--purple), var(--cyan))", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
          Varade.
        </span>
      </motion.h1>

      <motion.p {...fadeUp(0.7)}
        className="mt-8 max-w-xl leading-relaxed font-light"
        style={{ fontFamily: "var(--font-outfit)", color: "#8888aa", fontSize: "1.05rem" }}>
        Fast builder. Sharp thinker. Zero tolerance for mediocrity.
        I craft software that&apos;s clean by design and secure by obsession.
        The future is being assembled — fewer lines than you&apos;d expect,{" "}
        <strong style={{ color: "#f0f0ff", fontWeight: 500 }}>more impact than you&apos;d imagine.</strong>
      </motion.p>

      <motion.div {...fadeUp(0.9)} className="flex flex-wrap gap-3 mt-10">
        {["Python & AI/ML", "Cybersecurity", "ASP.NET Core", "Published Researcher", "RTCSA 2026"].map((b) => (
          <span key={b} className="text-xs px-4 py-1.5 rounded-full tracking-wider"
            style={{ fontFamily: "var(--font-mono)", color: "var(--purple)", border: "1px solid var(--glass-border)", background: "var(--purple-glow)" }}>
            {b}
          </span>
        ))}
      </motion.div>

      <motion.div {...fadeUp(1.1)} className="flex gap-5 mt-12">
        <a href="#projects"
          className="text-xs px-8 py-3.5 rounded tracking-widest uppercase font-medium transition-all duration-300 hover:opacity-80"
          style={{ fontFamily: "var(--font-mono)", background: "var(--purple)", color: "#fff", textDecoration: "none" }}>
          View Projects
        </a>
        <a href="#contact"
          className="text-xs px-8 py-3.5 rounded tracking-widest uppercase transition-all duration-300"
          style={{ fontFamily: "var(--font-mono)", color: "#8888aa", border: "1px solid rgba(255,255,255,0.1)", textDecoration: "none" }}
          onMouseEnter={e => { (e.target as HTMLElement).style.borderColor = "var(--purple)"; (e.target as HTMLElement).style.color = "#f0f0ff"; }}
          onMouseLeave={e => { (e.target as HTMLElement).style.borderColor = "rgba(255,255,255,0.1)"; (e.target as HTMLElement).style.color = "#8888aa"; }}>
          Get In Touch
        </a>
      </motion.div>
    </section>
  );
}