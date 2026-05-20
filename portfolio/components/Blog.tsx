"use client";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const posts = [
  { tag: "Coming Soon · Cybersecurity", title: "Building an Intelligent Honeypot with Generative AI", desc: "A deep dive into my RTCSA 2026 research — how LLMs create dynamic decoy environments that lure and study real attackers.", featured: true },
  { tag: "Coming Soon · AI/ML", title: "RAG-Based Document Q&A — How I Built It", desc: "Breaking down the architecture of a RAG pipeline — vector search, LangChain, and lessons learned." },
  { tag: "Coming Soon · Cybersecurity", title: "Threat Visualization with AbuseIPDB + VirusTotal", desc: "How I integrated 4 live security APIs into a real-time threat dashboard." },
  { tag: "Coming Soon · Python", title: "Python Tips That Actually Matter for Beginners", desc: "Not the usual fluff — real patterns, clean habits, and the mistakes I made so you don't have to." },
  { tag: "Coming Soon · DSA", title: "DSA Problem Walkthroughs — The Way Nobody Explains", desc: "My approach to breaking down LeetCode problems — intuition first, code second." },
  { tag: "Coming Soon · Career", title: "Internship Learnings — What They Don't Teach in College", desc: "Real lessons from 3 internships across web dev, AI/ML, and enterprise .NET." },
];

export default function Blog() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="blog" ref={ref} className="relative z-10 py-32 px-32 max-w-7xl mx-auto">
      <motion.div initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.7 }}>
        <p className="text-xs tracking-[0.2em] uppercase mb-4" style={{ fontFamily: "var(--font-mono)", color: "var(--purple)" }}>// 07. blog</p>
        <h2 className="mb-4 tracking-tight" style={{ fontFamily: "var(--font-syne)", fontSize: "clamp(2rem,4vw,3rem)", fontWeight: 700 }}>Writing & Insights</h2>
        <div className="w-16 h-0.5 mb-4" style={{ background: "linear-gradient(90deg, var(--purple), transparent)" }} />
        <p className="text-sm font-light mb-12 max-w-xl" style={{ fontFamily: "var(--font-outfit)", color: "#8888aa" }}>
          I write about Cybersecurity, AI/ML, and software engineering — topics I actually work on, not just read about.
        </p>
      </motion.div>

      <div className="grid grid-cols-3 gap-5">
        {posts.map((p, i) => (
          <motion.div key={p.title}
            initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6, delay: i * 0.1 }}
            className={`rounded-2xl p-7 flex flex-col gap-3 transition-all duration-300 hover:-translate-y-1 ${p.featured ? "col-span-3 grid grid-cols-3 items-center gap-6" : ""}`}
            style={{ background: p.featured ? "linear-gradient(135deg, rgba(168,85,247,0.06), rgba(34,211,238,0.03))" : "var(--glass)", border: `1px solid ${p.featured ? "rgba(168,85,247,0.3)" : "var(--glass-border)"}` }}
            onMouseEnter={e => (e.currentTarget.style.borderColor = "var(--purple)")}
            onMouseLeave={e => (e.currentTarget.style.borderColor = p.featured ? "rgba(168,85,247,0.3)" : "var(--glass-border)")}>
            <p className="text-xs tracking-wider uppercase" style={{ fontFamily: "var(--font-mono)", color: "var(--cyan)" }}>{p.tag}</p>
            <h3 className={`font-bold leading-snug ${p.featured ? "text-xl" : "text-sm"}`} style={{ fontFamily: "var(--font-syne)" }}>{p.title}</h3>
            <p className="text-xs font-light leading-relaxed flex-1" style={{ fontFamily: "var(--font-outfit)", color: "#8888aa" }}>{p.desc}</p>
            <p className="text-xs mt-auto" style={{ fontFamily: "var(--font-mono)", color: "var(--purple)" }}>✍️ Writing in progress</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}