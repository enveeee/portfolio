"use client";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const featured = [
  {
    tier: "★ Flagship — AI / Python",
    title: "RAG-Powered Document Q&A System",
    desc: "Upload any document, ask anything — the system retrieves context using vector search and generates accurate, grounded answers via LLMs. Built with LangChain and a custom RAG pipeline.",
    stack: ["Python", "LangChain", "RAG", "LLMs", "Vector DB"],
    emoji: "🤖",
    span: true,
  },
  {
    tier: "★ Flagship — Cybersecurity",
    title: "Smart Cybersecurity Threat Visualizer",
    desc: "Real-time threat dashboard — live IP reputation, phishing detection, breach analysis, and interactive threat maps. Powered by 4 live security APIs.",
    stack: ["ASP.NET Core", "AbuseIPDB", "VirusTotal", "HaveIBeenPwned"],
    emoji: "🛡️",
  },
  {
    tier: "Advanced",
    title: "School Management System",
    desc: "Full-stack system with CRUD operations, secure user authentication, session management, and admin dashboard.",
    stack: ["PHP", "MySQL", "Bootstrap", "PDO"],
    emoji: "🏫",
  },
];

const mini = [
  { title: "Calories Tracker App", desc: "Full system with modern UI, analytics, and backend logic. PHP, MySQL, Python." },
  { title: "Sentiment Analysis Model", desc: "Python ML model with 80–90% accuracy classifying text sentiment." },
  { title: "Weather App", desc: "Python + live API integration with real-time data fetching." },
  { title: "User Auth System", desc: "Secure login, session management, and validation. PHP, MySQL, Bootstrap." },
  { title: "BareBeauty Website", desc: "WordPress business website with custom theme and responsive layout." },
  { title: "Library Management System", desc: "Java-based system with full CRUD, search, and borrow/return tracking." },
];

export default function Projects() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="projects" ref={ref} className="relative z-10 py-32 px-32 max-w-7xl mx-auto">
      <motion.div initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.7 }}>
        <p className="text-xs tracking-[0.2em] uppercase mb-4" style={{ fontFamily: "var(--font-mono)", color: "var(--purple)" }}>// 04. projects</p>
        <h2 className="mb-4 tracking-tight" style={{ fontFamily: "var(--font-syne)", fontSize: "clamp(2rem,4vw,3rem)", fontWeight: 700 }}>Things I&apos;ve Built</h2>
        <div className="w-16 h-0.5 mb-12" style={{ background: "linear-gradient(90deg, var(--purple), transparent)" }} />
      </motion.div>

      <div className="grid grid-cols-2 gap-6 mb-6">
        {featured.map((p, i) => (
          <motion.div key={p.title}
            initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.7, delay: i * 0.15 }}
            className={`rounded-2xl p-8 transition-all duration-300 hover:-translate-y-1.5 group relative overflow-hidden ${p.span ? "col-span-2 grid grid-cols-2 gap-8 items-center" : ""}`}
            style={{ background: "var(--glass)", border: "1px solid var(--glass-border)" }}
            onMouseEnter={e => (e.currentTarget.style.borderColor = "var(--purple)")}
            onMouseLeave={e => (e.currentTarget.style.borderColor = "var(--glass-border)")}>
            <div className="absolute top-0 left-0 right-0 h-0.5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
              style={{ background: "linear-gradient(90deg, var(--purple), var(--cyan))" }} />
            <div>
              <p className="text-xs tracking-[0.15em] uppercase mb-3" style={{ fontFamily: "var(--font-mono)", color: "var(--cyan)" }}>{p.tier}</p>
              <h3 className="text-xl font-bold mb-3 leading-tight" style={{ fontFamily: "var(--font-syne)" }}>{p.title}</h3>
              <p className="text-sm font-light leading-relaxed mb-5" style={{ fontFamily: "var(--font-outfit)", color: "#8888aa" }}>{p.desc}</p>
              <div className="flex flex-wrap gap-2 mb-6">
                {p.stack.map((s) => (
                  <span key={s} className="text-xs px-2.5 py-1 rounded"
                    style={{ fontFamily: "var(--font-mono)", background: "rgba(34,211,238,0.08)", border: "1px solid rgba(34,211,238,0.15)", color: "var(--cyan)" }}>{s}</span>
                ))}
              </div>
              <a href="https://github.com/enveeee" target="_blank"
                className="text-xs transition-all duration-200"
                style={{ fontFamily: "var(--font-mono)", color: "var(--purple)", textDecoration: "none" }}>→ GitHub</a>
            </div>
            {p.span && (
              <div className="rounded-xl h-48 flex items-center justify-center text-6xl opacity-40"
                style={{ background: "linear-gradient(135deg, rgba(168,85,247,0.1), rgba(34,211,238,0.05))" }}>
                {p.emoji}
              </div>
            )}
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-3 gap-4">
        {mini.map((p, i) => (
          <motion.div key={p.title}
            initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6, delay: 0.4 + i * 0.1 }}
            className="rounded-xl p-5 transition-all duration-300 hover:-translate-y-1"
            style={{ background: "var(--glass)", border: "1px solid var(--glass-border)" }}
            onMouseEnter={e => (e.currentTarget.style.borderColor = "rgba(168,85,247,0.4)")}
            onMouseLeave={e => (e.currentTarget.style.borderColor = "var(--glass-border)")}>
            <h4 className="font-semibold mb-2 text-sm" style={{ fontFamily: "var(--font-syne)" }}>{p.title}</h4>
            <p className="text-xs leading-relaxed" style={{ fontFamily: "var(--font-outfit)", color: "#8888aa" }}>{p.desc}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}