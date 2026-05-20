"use client";
import { useEffect, useState } from "react";

const links = ["about", "skills", "experience", "projects", "research", "blog", "contact"];

export default function Navbar() {
  const [active, setActive] = useState("");

  useEffect(() => {
    const handleScroll = () => {
      const sections = links.map((l) => document.getElementById(l));
      sections.forEach((s) => {
        if (s && window.scrollY >= s.offsetTop - 200) setActive(s.id);
      });
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 flex justify-between items-center px-16 py-6"
      style={{ background: "rgba(8,8,16,0.8)", backdropFilter: "blur(20px)", borderBottom: "1px solid var(--glass-border)" }}>
      <div className="text-xl font-black tracking-tight"
        style={{ fontFamily: "var(--font-syne)", background: "linear-gradient(135deg, var(--purple), var(--cyan))", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
        SV
      </div>
      <ul className="flex gap-10 list-none">
        {links.map((l) => (
          <li key={l}>
            <a href={`#${l}`}
              className="text-xs tracking-widest uppercase transition-colors duration-300"
              style={{
                fontFamily: "var(--font-mono)",
                color: active === l ? "var(--purple)" : "var(--gray, #8888aa)",
                textDecoration: "none",
              }}>
              {l}
            </a>
          </li>
        ))}
        <li>
          <a href="/resume.pdf" download
            className="text-xs tracking-widest uppercase px-4 py-1.5 rounded transition-all duration-300 hover:text-white"
            style={{
              fontFamily: "var(--font-mono)",
              color: "var(--purple)",
              border: "1px solid var(--purple)",
              textDecoration: "none",
            }}>
            Resume ↓
          </a>
        </li>
      </ul>
    </nav>
  );
}