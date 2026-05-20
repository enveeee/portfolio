"use client";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const jobs = [
  {
    date: "2025 — Present",
    title: ".NET Developer Intern",
    company: "Infinity Techno Solutions",
    desc: "Building enterprise web applications using ASP.NET Core MVC. Developing a Smart Cybersecurity Threat Visualizer with real-time integrations — AbuseIPDB, VirusTotal, HaveIBeenPwned, and IPStack.",
  },
  {
    date: "April 2025 — May 2025",
    title: "AI/ML Intern",
    company: "Codec Technologies · Mentor: Dr. Anurag Shrivastava",
    desc: "Built a Sentiment Analysis model in Python achieving 80–90% accuracy. Applied full ML workflows — preprocessing, feature extraction, model training, and evaluation. Earned exceptional Letter of Recommendation.",
  },
  {
    date: "May 2025 · 120 Hours",
    title: "Web Development Trainee",
    company: "Upturn India Technologies · Mr. Nikhil Bhalerao",
    desc: "Developed full-stack web modules using PHP, MySQL, and Bootstrap. Built secure login systems, CRUD operations, and optimized database queries. Delivered daily technical reports ensuring SDLC compliance.",
  },
];

export default function Experience() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="experience" ref={ref} className="relative z-10 py-32 px-32 max-w-7xl mx-auto">
      <motion.div initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.7 }}>
        <p className="text-xs tracking-[0.2em] uppercase mb-4" style={{ fontFamily: "var(--font-mono)", color: "var(--purple)" }}>// 03. experience</p>
        <h2 className="mb-4 tracking-tight" style={{ fontFamily: "var(--font-syne)", fontSize: "clamp(2rem,4vw,3rem)", fontWeight: 700 }}>Work Experience</h2>
        <div className="w-16 h-0.5 mb-12" style={{ background: "linear-gradient(90deg, var(--purple), transparent)" }} />
      </motion.div>

      <div className="relative pl-8" style={{ borderLeft: "1px solid rgba(168,85,247,0.3)" }}>
        {jobs.map((job, i) => (
          <motion.div key={job.title}
            initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.7, delay: i * 0.2 }}
            className="relative pl-8 mb-10">
            <div className="absolute -left-[2.35rem] top-1.5 w-2.5 h-2.5 rounded-full"
              style={{ background: "var(--purple)", boxShadow: "0 0 12px var(--purple)" }} />
            <p className="text-xs tracking-wider mb-1" style={{ fontFamily: "var(--font-mono)", color: "var(--purple)" }}>{job.date}</p>
            <h3 className="text-lg font-bold mb-1" style={{ fontFamily: "var(--font-syne)" }}>{job.title}</h3>
            <p className="text-sm mb-3" style={{ color: "#8888aa" }}>{job.company}</p>
            <p className="text-sm font-light leading-relaxed" style={{ fontFamily: "var(--font-outfit)", color: "#8888aa" }}>{job.desc}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}