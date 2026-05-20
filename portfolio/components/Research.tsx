"use client";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";

export default function Research() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="research" ref={ref} className="relative z-10 py-32 px-32 max-w-7xl mx-auto">
      <motion.div initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.7 }}>
        <p className="text-xs tracking-[0.2em] uppercase mb-4" style={{ fontFamily: "var(--font-mono)", color: "var(--purple)" }}>// 05. research</p>
        <h2 className="mb-4 tracking-tight" style={{ fontFamily: "var(--font-syne)", fontSize: "clamp(2rem,4vw,3rem)", fontWeight: 700 }}>Published Research</h2>
        <div className="w-16 h-0.5 mb-12" style={{ background: "linear-gradient(90deg, var(--purple), transparent)" }} />
      </motion.div>

      <motion.div initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.7, delay: 0.2 }}
        className="rounded-2xl p-12 relative overflow-hidden"
        style={{ background: "var(--glass)", border: "1px solid var(--glass-border)" }}>
        <div className="absolute top-0 right-0 w-96 h-96 rounded-full pointer-events-none"
          style={{ background: "radial-gradient(circle, rgba(168,85,247,0.06), transparent 70%)", transform: "translate(30%, -30%)" }} />
        <span className="inline-block text-xs px-4 py-1.5 rounded-full mb-6 tracking-widest"
          style={{ fontFamily: "var(--font-mono)", color: "var(--purple)", border: "1px solid var(--purple)", background: "rgba(168,85,247,0.1)" }}>
          RTCSA 2026 · Presented Live
        </span>
        <h3 className="text-2xl font-bold leading-snug mb-4 max-w-2xl"
          style={{ fontFamily: "var(--font-syne)" }}>
          Building Intelligent Honeypots to Trap Hackers Using Generative AI
        </h3>
        <p className="text-sm mb-6 tracking-wide" style={{ fontFamily: "var(--font-mono)", color: "var(--cyan)" }}>
          Co-authored with Prof. Archana Bendale & Prof. Pawan Malani · K.K. Wagh College, Nashik
        </p>
        <p className="text-sm font-light leading-relaxed max-w-2xl mb-8"
          style={{ fontFamily: "var(--font-outfit)", color: "#8888aa" }}>
          An adaptive honeypot system powered by Generative AI and LLMs — creating dynamic, believable decoy environments that lure and study real attackers. Significantly improves threat intelligence over static honeypots.
        </p>
        <div className="flex flex-wrap gap-3">
          {["Generative AI", "LLMs", "Cybersecurity", "Threat Intelligence", "Honeypots"].map((tag) => (
            <span key={tag} className="text-xs px-4 py-1.5 rounded-full tracking-wider"
              style={{ fontFamily: "var(--font-mono)", color: "var(--purple)", border: "1px solid var(--glass-border)", background: "var(--purple-glow)" }}>
              {tag}
            </span>
          ))}
        </div>
      </motion.div>
    </section>
  );
}