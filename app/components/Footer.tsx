"use client";

import RevealOnScroll from "./RevealOnScroll";

export default function Footer() {
  return (
    <footer className="px-8 mt-16" style={{ paddingTop: "0", paddingBottom: "5rem" }}>
      {/* Gradient top border */}
      <div
        style={{
          height: "1px",
          background: "linear-gradient(90deg, transparent, #7C5CFC, #00D4AA, transparent)",
          marginBottom: "5rem",
        }}
      />

      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-start md:items-end justify-between gap-8">

        <RevealOnScroll delay={0}>
          <div>
            <p
              className="gradient-text font-black mb-1"
              style={{ fontSize: "clamp(1.8rem,4vw,3rem)", letterSpacing: "-0.03em" }}
            >
              Ong Kai Xin.
            </p>
            <p
              className="font-mono uppercase"
              style={{ fontSize: "10px", letterSpacing: "0.2em", color: "#6868A0" }}
            >
              Design &amp; Interactive Media
            </p>
          </div>
        </RevealOnScroll>

        <RevealOnScroll delay={150}>
          <div className="flex flex-col md:items-end gap-3">
            <a
              href="mailto:your@email.com"
              data-cursor="hover"
              className="text-sm transition-colors duration-300"
              style={{ color: "#6868A0" }}
              onMouseEnter={e => (e.currentTarget.style.color = "#7C5CFC")}
              onMouseLeave={e => (e.currentTarget.style.color = "#6868A0")}
            >
              your@email.com
            </a>
            <p
              className="font-mono uppercase"
              style={{ fontSize: "9px", letterSpacing: "0.15em", color: "#2E2E5A" }}
            >
              Built with Next.js &amp; Tailwind CSS
            </p>
          </div>
        </RevealOnScroll>

      </div>
    </footer>
  );
}
