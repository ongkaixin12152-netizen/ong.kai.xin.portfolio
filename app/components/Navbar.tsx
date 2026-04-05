"use client";

import { useState, useEffect } from "react";

const navLinks = [
  { href: "#about",          label: "About" },
  { href: "#skills",         label: "Skills" },
  { href: "#3d-animation",   label: "3D" },
  { href: "#interactive-av", label: "A/V" },
  { href: "#web-design",     label: "Web" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open,     setOpen]     = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", fn, { passive: true });
    return () => window.removeEventListener("scroll", fn);
  }, []);

  return (
    <nav
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
        scrolled
          ? "backdrop-blur-xl border-b"
          : "bg-transparent"
      }`}
      style={
        scrolled
          ? { background: "rgba(7,7,18,0.8)", borderColor: "rgba(255,255,255,0.06)" }
          : undefined
      }
    >
      <div className="max-w-7xl mx-auto px-8 h-20 flex items-center justify-between">

        {/* Logo */}
        <a
          href="#about"
          data-cursor="hover"
          className="group text-sm font-semibold tracking-tight transition-colors duration-300"
          style={{ color: "#E2E2F2", fontFamily: "var(--font-geist-mono)" }}
        >
          <span className="group-hover:hidden">OKX</span>
          <span
            className="hidden group-hover:inline gradient-text"
          >
            Ong Kai Xin
          </span>
        </a>

        {/* Desktop links */}
        <ul className="hidden md:flex items-center gap-10">
          {navLinks.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                data-cursor="hover"
                className="transition-colors duration-300 text-xs tracking-[0.12em] uppercase font-mono"
                style={{ color: "#6868A0" }}
                onMouseEnter={e => (e.currentTarget.style.color = "#E2E2F2")}
                onMouseLeave={e => (e.currentTarget.style.color = "#6868A0")}
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Mobile toggle */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden flex flex-col gap-[5px] p-2"
          aria-label="Menu"
          data-cursor="hover"
        >
          {[0, 1, 2].map((i) => (
            <span
              key={i}
              className={`block h-px transition-all duration-300 ${
                i === 0 ? open ? "w-5 translate-y-[7px] rotate-45"    : "w-5"
                : i === 1 ? open ? "w-0 opacity-0"                     : "w-3"
                :           open ? "w-5 -translate-y-[7px] -rotate-45" : "w-5"
              }`}
              style={{ background: "#E2E2F2" }}
            />
          ))}
        </button>
      </div>

      {/* Mobile menu */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-500 ${
          open ? "max-h-64" : "max-h-0"
        }`}
      >
        <div
          className="backdrop-blur-xl px-8 pb-8 flex flex-col gap-6"
          style={{ background: "rgba(7,7,18,0.95)", borderTop: "1px solid rgba(255,255,255,0.06)" }}
        >
          {navLinks.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              data-cursor="hover"
              className="transition-colors text-xs tracking-[0.15em] uppercase font-mono"
              style={{ color: "#6868A0" }}
              onMouseEnter={e => (e.currentTarget.style.color = "#E2E2F2")}
              onMouseLeave={e => (e.currentTarget.style.color = "#6868A0")}
            >
              {l.label}
            </a>
          ))}
        </div>
      </div>
    </nav>
  );
}
