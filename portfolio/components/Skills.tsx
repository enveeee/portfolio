"use client";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const skillData = [
  { title: "Languages", tags: ["Python", "PHP", "JavaScript", "SQL", "Java", "C", "HTML/CSS"] },
  { title: "Cloud / AI / ML", tags: ["AWS", "GCP", "TensorFlow", "PowerBI", "RAG", "LLMs"] },
  { title: "Frameworks & Tools", tags: ["ASP.NET Core", "Bootstrap", "WordPress", "MySQL", "Firebase", "Git", "Docker", "Linux", "APIs"] },
];

export default function Skills() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="skills" ref={ref} className="relative z-10 py-32 px-32 max-w-7xl mx-auto">
      <motion.div initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.7 }}>
        <p className="text-xs tracking-[0.2em] uppercase mb-4" style={{ fontFamily: "var(--font-mono)", color: "var(--purple)" }}>// 02. skills</p>
        <h2 className="mb-4 tracking-tight" style={{ fontFamily: "var(--font-syne)", fontSize: "clamp(2rem,4vw,3rem)", fontWeight: 700 }}>Technical Arsenal</h2>
        <div className="w-16 h-0.5 mb-12" style={{ background: "linear-gradient(90deg, var(--purple), transparent)" }} />
      </motion.div>

      <div className="grid grid-cols-3 gap-6">
        {skillData.map((cat, i) => (
          <motion.div key={cat.title}
            initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.7, delay: i * 0.15 }}
            className="rounded-2xl p-7 transition-all duration-300 hover:border-[var(--purple)]"
            style={{ background: "var(--glass)", border: "1px solid var(--glass-border)" }}>
            <p className="text-xs tracking-[0.15em] uppercase mb-5" style={{ fontFamily: "var(--font-mono)", color: "var(--purple)" }}>{cat.title}</p>
            <div className="flex flex-wrap gap-2">
              {cat.tags.map((tag) => (
                <span key={tag} className="text-xs px-3 py-1.5 rounded transition-all duration-200 cursor-default"
                  style={{ fontFamily: "var(--font-mono)", background: "rgba(168,85,247,0.08)", border: "1px solid rgba(168,85,247,0.15)", color: "#f0f0ff" }}
                  onMouseEnter={e => { (e.target as HTMLElement).style.background = "rgba(168,85,247,0.2)"; (e.target as HTMLElement).style.color = "var(--purple)"; }}
                  onMouseLeave={e => { (e.target as HTMLElement).style.background = "rgba(168,85,247,0.08)"; (e.target as HTMLElement).style.color = "#f0f0ff"; }}>
                  {tag}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}