"use client";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const certs = [
  { icon: "☁️", name: "Google Cloud Digital Leader", issuer: "LinkedIn Learning" },
  { icon: "🤖", name: "Data Scientist Training & Internship", issuer: "DevTown" },
  { icon: "🐍", name: "Advanced Python Programming", issuer: "K.V.N. Naik College" },
  { icon: "📱", name: "Mobile App & IoT Development", issuer: "K.V.N. Naik College" },
];

export default function Certifications() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="certifications" ref={ref} className="relative z-10 py-32 px-32 max-w-7xl mx-auto">
      <motion.div initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.7 }}>
        <p className="text-xs tracking-[0.2em] uppercase mb-4" style={{ fontFamily: "var(--font-mono)", color: "var(--purple)" }}>// 06. certifications</p>
        <h2 className="mb-4 tracking-tight" style={{ fontFamily: "var(--font-syne)", fontSize: "clamp(2rem,4vw,3rem)", fontWeight: 700 }}>Certifications</h2>
        <div className="w-16 h-0.5 mb-12" style={{ background: "linear-gradient(90deg, var(--purple), transparent)" }} />
      </motion.div>

      <div className="grid grid-cols-4 gap-4">
        {certs.map((c, i) => (
          <motion.div key={c.name}
            initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6, delay: i * 0.1 }}
            className="rounded-xl p-5 transition-all duration-300 hover:-translate-y-1"
            style={{ background: "var(--glass)", border: "1px solid var(--glass-border)" }}
            onMouseEnter={e => (e.currentTarget.style.borderColor = "rgba(168,85,247,0.4)")}
            onMouseLeave={e => (e.currentTarget.style.borderColor = "var(--glass-border)")}>
            <div className="text-2xl mb-3">{c.icon}</div>
            <h4 className="font-semibold text-sm mb-1" style={{ fontFamily: "var(--font-syne)" }}>{c.name}</h4>
            <p className="text-xs" style={{ color: "#8888aa" }}>{c.issuer}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}