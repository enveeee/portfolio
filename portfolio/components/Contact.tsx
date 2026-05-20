"use client";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";

export default function Contact() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="contact" ref={ref} className="relative z-10 py-32 px-32 max-w-7xl mx-auto text-center">
      <motion.div initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.7 }}>
        <p className="text-xs tracking-[0.2em] uppercase mb-4" style={{ fontFamily: "var(--font-mono)", color: "var(--purple)" }}>// 08. contact</p>
        <h2 className="mb-4 tracking-tight" style={{ fontFamily: "var(--font-syne)", fontSize: "clamp(2rem,4vw,3rem)", fontWeight: 700 }}>Let&apos;s Build Something</h2>
        <div className="w-16 h-0.5 mb-6 mx-auto" style={{ background: "linear-gradient(90deg, var(--purple), transparent)" }} />
        <p className="text-sm font-light max-w-md mx-auto mb-12 leading-relaxed"
          style={{ fontFamily: "var(--font-outfit)", color: "#8888aa" }}>
          Open to internships, full-time roles, collaborations, and interesting conversations. Available from mid-2026.
        </p>
      </motion.div>

      <motion.div initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.7, delay: 0.2 }}
        className="flex justify-center gap-5 flex-wrap">
        {[
          { label: "✉ Email", href: "mailto:sanskrutivarade@gmail.com" },
          { label: "in LinkedIn", href: "https://linkedin.com/in/varades" },
          { label: "⌥ GitHub", href: "https://github.com/enveeee" },
        ].map((l) => (
          <a key={l.label} href={l.href} target="_blank"
            className="text-xs px-8 py-4 rounded-lg tracking-wider transition-all duration-300"
            style={{ fontFamily: "var(--font-mono)", color: "#f0f0ff", border: "1px solid var(--glass-border)", background: "var(--glass)", textDecoration: "none" }}
            onMouseEnter={e => { (e.currentTarget as HTMLElement).style.borderColor = "var(--purple)"; (e.currentTarget as HTMLElement).style.color = "var(--purple)"; (e.currentTarget as HTMLElement).style.background = "var(--purple-glow)"; }}
            onMouseLeave={e => { (e.currentTarget as HTMLElement).style.borderColor = "var(--glass-border)"; (e.currentTarget as HTMLElement).style.color = "#f0f0ff"; (e.currentTarget as HTMLElement).style.background = "var(--glass)"; }}>
            {l.label}
          </a>
        ))}
      </motion.div>
    </section>
  );
}