"use client";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const stats = [
  { num: "3", label: "Internships" },
  { num: "20+", label: "Projects Built" },
  { num: "1", label: "Research Paper" },
  { num: "8+", label: "Tech Stacks" },
];

export default function About() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" ref={ref} className="relative z-10 py-32 px-32 max-w-7xl mx-auto">
      <motion.div initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.7 }}>
        <p className="text-xs tracking-[0.2em] uppercase mb-4" style={{ fontFamily: "var(--font-mono)", color: "var(--purple)" }}>// 01. about</p>
        <h2 className="mb-4 tracking-tight" style={{ fontFamily: "var(--font-syne)", fontSize: "clamp(2rem,4vw,3rem)", fontWeight: 700 }}>Who I Am</h2>
        <div className="w-16 h-0.5 mb-12" style={{ background: "linear-gradient(90deg, var(--purple), transparent)" }} />
      </motion.div>

      <div className="grid grid-cols-2 gap-16 items-start">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.7, delay: 0.2 }}
          className="space-y-5 font-light leading-relaxed" style={{ fontFamily: "var(--font-outfit)", color: "#8888aa", fontSize: "1rem" }}>
          <p>I&apos;m <strong style={{ color: "#f0f0ff", fontWeight: 500 }}>Sanskruti Varade</strong> — a software engineer with a deep obsession for <strong style={{ color: "#f0f0ff", fontWeight: 500 }}>Cybersecurity</strong> and <strong style={{ color: "#f0f0ff", fontWeight: 500 }}>Cloud-driven systems</strong>. I don&apos;t build things just to make them work — I build them to last, scale, and impress.</p>
          <p>I&apos;ve presented original research at an <strong style={{ color: "#f0f0ff", fontWeight: 500 }}>international conference</strong>, worked across <strong style={{ color: "#f0f0ff", fontWeight: 500 }}>3 internships</strong> spanning web development, AI/ML, and enterprise .NET — and I&apos;m still going.</p>
          <p>Currently building real-world projects, grinding DSA, and engineering my path toward the companies that set the bar. <strong style={{ color: "#f0f0ff", fontWeight: 500 }}>Available for opportunities from mid-2026.</strong></p>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.7, delay: 0.4 }}
          className="grid grid-cols-2 gap-4">
          {stats.map((s) => (
            <div key={s.label} className="rounded-xl p-6 text-center" style={{ background: "var(--glass)", border: "1px solid var(--glass-border)" }}>
              <div className="text-4xl font-black mb-1" style={{ fontFamily: "var(--font-syne)", background: "linear-gradient(135deg, var(--purple), var(--cyan))", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>{s.num}</div>
              <div className="text-xs tracking-widest uppercase" style={{ fontFamily: "var(--font-mono)", color: "#8888aa" }}>{s.label}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}