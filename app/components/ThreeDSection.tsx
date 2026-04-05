"use client";

import { useRef, useState, useCallback, useEffect } from "react";
import RevealOnScroll from "./RevealOnScroll";

// ─── Model data ───────────────────────────────────────────────────────────────
// Update title / tags when you're ready — src paths match /public/models/

const models = [
  {
    id: 1,
    title: "Project 01",
    src: "/models/game model 1.glb",
    tags: ["3ds Max", "Character"],
    accent: "#7C5CFC",
  },
  {
    id: 2,
    title: "Project 02",
    src: "/models/game model 2.glb",
    tags: ["3ds Max", "Animation"],
    accent: "#00D4AA",
  },
  {
    id: 3,
    title: "Project 03",
    src: "/models/game model 3.glb",
    tags: ["Unity", "Character"],
    accent: "#FF4D6D",
  },
  {
    id: 4,
    title: "Project 04",
    src: "/models/game model 4.glb",
    tags: ["3ds Max", "Creature"],
    accent: "#7C5CFC",
  },
  {
    id: 5,
    title: "Project 05",
    src: "/models/game model 5.glb",
    tags: ["Unity", "Skeletal"],
    accent: "#00D4AA",
  },
  {
    id: 6,
    title: "Project 06",
    src: "/models/game model.glb",
    tags: ["3ds Max", "Skeletal"],
    accent: "#FF4D6D",
  },
];

// ─── Model card ───────────────────────────────────────────────────────────────

function ModelCard({ model }: { model: (typeof models)[0] }) {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      data-cursor="hover"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        flexShrink: 0,
        width:  "clamp(280px, 30vw, 380px)",
        borderRadius: "20px",
        overflow: "hidden",
        background: "rgba(255,255,255,0.04)",
        border: `1px solid ${hovered ? model.accent + "55" : "rgba(255,255,255,0.08)"}`,
        backdropFilter: "blur(20px)",
        WebkitBackdropFilter: "blur(20px)",
        transform: hovered ? "scale(1.03)" : "scale(1)",
        boxShadow: hovered
          ? `0 0 48px ${model.accent}30, 0 24px 64px rgba(0,0,0,0.3)`
          : "0 8px 32px rgba(0,0,0,0.2)",
        transition:
          "transform 0.4s cubic-bezier(.23,1,.32,1), box-shadow 0.4s cubic-bezier(.23,1,.32,1), border-color 0.3s ease",
        scrollSnapAlign: "start",
        cursor: "default",
      }}
    >
      {/* model-viewer */}
      <div style={{ position: "relative", height: "340px", background: "#ffffff" }}>
        <model-viewer
          src={model.src}
          alt={model.title}
          camera-controls
          auto-rotate
          auto-rotate-delay={800}
          rotation-per-second="18deg"
          shadow-intensity="0.8"
          shadow-softness="0.7"
          environment-image="neutral"
          exposure="0.85"
          style={{
            width: "100%",
            height: "100%",
            background: "#ffffff",
          } as React.CSSProperties}
        />

        {/* Accent glow behind model on hover */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            pointerEvents: "none",
            background: `radial-gradient(ellipse at 50% 80%, ${model.accent}18 0%, transparent 65%)`,
            opacity: hovered ? 1 : 0,
            transition: "opacity 0.5s ease",
          }}
        />

        {/* Index badge */}
        <span
          style={{
            position: "absolute",
            top: "14px",
            right: "14px",
            fontFamily: "var(--font-geist-mono)",
            fontSize: "9px",
            letterSpacing: "0.25em",
            color: "#2E2E5A",
            background: "rgba(7,7,18,0.7)",
            padding: "4px 8px",
            borderRadius: "100px",
          }}
        >
          {String(model.id).padStart(2, "0")}
        </span>
      </div>

      {/* Card info */}
      <div style={{ padding: "20px 24px 24px" }}>
        <h3
          style={{
            fontSize: "1rem",
            fontWeight: 700,
            letterSpacing: "-0.01em",
            color: hovered ? "#E2E2F2" : "#A0A0C0",
            marginBottom: "10px",
            transition: "color 0.3s ease",
          }}
        >
          {model.title}
        </h3>

        <div style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
          {model.tags.map((tag) => (
            <span
              key={tag}
              style={{
                fontFamily: "var(--font-geist-mono)",
                fontSize: "9px",
                letterSpacing: "0.15em",
                textTransform: "uppercase",
                color: model.accent,
                background: `${model.accent}14`,
                border: `1px solid ${model.accent}30`,
                padding: "3px 10px",
                borderRadius: "100px",
              }}
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── Section ──────────────────────────────────────────────────────────────────

export default function ThreeDSection() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [canLeft,  setCanLeft]  = useState(false);
  const [canRight, setCanRight] = useState(true);

  const STEP = 400; // px per arrow click

  const updateArrows = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    setCanLeft(el.scrollLeft > 4);
    setCanRight(el.scrollLeft < el.scrollWidth - el.clientWidth - 4);
  }, []);

  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;
    updateArrows();
    el.addEventListener("scroll", updateArrows, { passive: true });
    return () => el.removeEventListener("scroll", updateArrows);
  }, [updateArrows]);

  const scrollBy = (dir: "left" | "right") => {
    trackRef.current?.scrollBy({
      left: dir === "right" ? STEP : -STEP,
      behavior: "smooth",
    });
  };

  return (
    <section id="3d-animation" className="py-32">
      <div className="max-w-7xl mx-auto">

        {/* ── Header ── */}
        <RevealOnScroll delay={0}>
          <div
            className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12"
            style={{ paddingLeft: "2rem", paddingRight: "2rem" }}
          >
            <div>
              <p
                className="font-mono uppercase mb-4"
                style={{ fontSize: "10px", letterSpacing: "0.3em", color: "#6868A0" }}
              >
                01 — 3D Animation
              </p>
              <h2
                className="font-black leading-none"
                style={{
                  fontSize: "clamp(2.5rem,6vw,5rem)",
                  letterSpacing: "-0.03em",
                  color: "#E2E2F2",
                }}
              >
                Skeletal
                <br />
                <span className="gradient-text">Animation</span>
              </h2>
            </div>

            {/* Arrow controls */}
            <div className="flex items-center gap-3">
              <button
                onClick={() => scrollBy("left")}
                disabled={!canLeft}
                data-cursor="hover"
                style={{
                  width: "44px",
                  height: "44px",
                  borderRadius: "50%",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  background: canLeft ? "rgba(124,92,252,0.15)" : "rgba(255,255,255,0.04)",
                  border: `1px solid ${canLeft ? "rgba(124,92,252,0.4)" : "rgba(255,255,255,0.08)"}`,
                  color: canLeft ? "#A896FC" : "#2E2E5A",
                  transition: "all 0.3s ease",
                  cursor: canLeft ? "pointer" : "default",
                }}
                aria-label="Scroll left"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none"
                  stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="15 18 9 12 15 6" />
                </svg>
              </button>

              <button
                onClick={() => scrollBy("right")}
                disabled={!canRight}
                data-cursor="hover"
                style={{
                  width: "44px",
                  height: "44px",
                  borderRadius: "50%",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  background: canRight ? "rgba(124,92,252,0.15)" : "rgba(255,255,255,0.04)",
                  border: `1px solid ${canRight ? "rgba(124,92,252,0.4)" : "rgba(255,255,255,0.08)"}`,
                  color: canRight ? "#A896FC" : "#2E2E5A",
                  transition: "all 0.3s ease",
                  cursor: canRight ? "pointer" : "default",
                }}
                aria-label="Scroll right"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none"
                  stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="9 18 15 12 9 6" />
                </svg>
              </button>

              {/* Counter */}
              <span
                className="font-mono"
                style={{ fontSize: "10px", letterSpacing: "0.15em", color: "#2E2E5A" }}
              >
                {models.length} models
              </span>
            </div>
          </div>
        </RevealOnScroll>

        {/* ── Horizontal scroll track ── */}
        <RevealOnScroll delay={150}>
          <div
            ref={trackRef}
            style={{
              display: "flex",
              gap: "20px",
              overflowX: "auto",
              overflowY: "visible",
              paddingLeft: "2rem",
              paddingRight: "2rem",
              paddingBottom: "24px",
              scrollSnapType: "x mandatory",
              scrollbarWidth: "none",      // Firefox
              msOverflowStyle: "none",     // IE
              WebkitOverflowScrolling: "touch",
            }}
          >
            {/* Hide webkit scrollbar via inline style trick */}
            <style>{`
              #model-track::-webkit-scrollbar { display: none; }
            `}</style>

            {models.map((model) => (
              <ModelCard key={model.id} model={model} />
            ))}

            {/* Right padding sentinel */}
            <div style={{ flexShrink: 0, width: "1px" }} />
          </div>
        </RevealOnScroll>

        {/* ── Drag hint ── */}
        <RevealOnScroll delay={300}>
          <p
            className="font-mono uppercase text-center mt-4"
            style={{
              fontSize: "9px",
              letterSpacing: "0.25em",
              color: "#2E2E5A",
            }}
          >
            ← Drag or use arrows to explore · Drag model to rotate →
          </p>
        </RevealOnScroll>

      </div>
    </section>
  );
}
