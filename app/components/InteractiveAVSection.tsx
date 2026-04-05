"use client";

import { useRef, MouseEvent as ReactMouseEvent } from "react";
import RevealOnScroll from "./RevealOnScroll";

const avProjects = [
  {
    id: 1,
    title: "Generative Visuals",
    tool: "Processing",
    year: "2024",
    description:
      "Interactive generative sketch responding to mouse and keyboard. Export from Processing to p5.js JS mode, host in /public/sketches/, embed via iframe.",
    embedSrc: "",
    tags: ["Processing", "Generative", "Interactive"],
    accent: "#22d3ee",
  },
  {
    id: 2,
    title: "Audio-Reactive Patch",
    tool: "Pure Data",
    year: "2024",
    description:
      "Sound synthesis and audio-reactive visuals. Compile .pd → WebAssembly via WebPd and embed inline.",
    embedSrc: "",
    tags: ["Pure Data", "Audio", "Synthesis"],
    accent: "#f59e0b",
  },
  {
    id: 3,
    title: "AV Performance",
    tool: "Processing + Pure Data",
    year: "2025",
    description:
      "Live-coded audiovisual performance. Processing handles visuals; Pure Data drives sound via OSC.",
    embedSrc: "",
    tags: ["Processing", "Pure Data", "OSC", "Live"],
    accent: "#ec4899",
  },
];

function AVPlaceholder({ accent, tool }: { accent: string; tool: string }) {
  return (
    <div
      className="w-full aspect-video flex flex-col items-center justify-center gap-3 relative overflow-hidden"
      style={{ background: "#0C0C1E" }}
    >
      <div
        className="absolute inset-0"
        style={{
          background: `radial-gradient(ellipse at 50% 50%, ${accent} 0%, transparent 70%)`,
          opacity: 0.08,
        }}
      />
      <svg
        xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24"
        fill="none" stroke={accent} strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"
        style={{ opacity: 0.4 }}
      >
        <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/>
        <path d="M15.54 8.46a5 5 0 0 1 0 7.07"/>
        <path d="M19.07 4.93a10 10 0 0 1 0 14.14"/>
      </svg>
      <p
        className="font-mono uppercase relative z-10"
        style={{ fontSize: "9px", letterSpacing: "0.25em", color: "#2E2E5A" }}
      >
        {tool}
      </p>
    </div>
  );
}

interface TiltCardProps {
  children: React.ReactNode;
  className?: string;
}

function TiltCard({ children, className = "" }: TiltCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: ReactMouseEvent<HTMLDivElement>) => {
    const card = cardRef.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width  - 0.5) * 2;
    const y = ((e.clientY - rect.top)  / rect.height - 0.5) * 2;
    card.style.transform = `perspective(1000px) rotateY(${x * 10}deg) rotateX(${-y * 10}deg) scale(1.02)`;
  };

  const handleMouseLeave = () => {
    const card = cardRef.current;
    if (!card) return;
    card.style.transition = "transform 0.5s cubic-bezier(.16,1,.3,1), box-shadow 0.3s ease";
    card.style.transform = "perspective(1000px) rotateY(0deg) rotateX(0deg) scale(1)";
    setTimeout(() => {
      if (cardRef.current) cardRef.current.style.transition = "";
    }, 500);
  };

  return (
    <div
      ref={cardRef}
      data-cursor="hover"
      className={`glass tilt-card rounded-2xl overflow-hidden ${className}`}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      {children}
    </div>
  );
}

export default function InteractiveAVSection() {
  return (
    <section id="interactive-av" className="py-32 px-8">
      <div className="max-w-7xl mx-auto">

        {/* Header */}
        <RevealOnScroll delay={0}>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
            <div>
              <p
                className="font-mono uppercase mb-4"
                style={{ fontSize: "10px", letterSpacing: "0.3em", color: "#6868A0" }}
              >
                02 — Interactive A/V
              </p>
              <h2
                className="font-black leading-none"
                style={{ fontSize: "clamp(2.5rem,6vw,5rem)", letterSpacing: "-0.03em", color: "#E2E2F2" }}
              >
                Audio-Visual
                <br />
                <span className="gradient-text">Works</span>
              </h2>
            </div>
            <p className="max-w-xs text-sm leading-relaxed" style={{ color: "#6868A0" }}>
              Generative visuals, sound synthesis, and live-coded performances
              with Processing and Pure Data.
            </p>
          </div>
        </RevealOnScroll>

        {/* Featured — full width */}
        <RevealOnScroll delay={100}>
          <TiltCard className="mb-6">
            {avProjects[0].embedSrc ? (
              <iframe
                src={avProjects[0].embedSrc}
                title={avProjects[0].title}
                className="w-full aspect-video"
                allow="autoplay"
              />
            ) : (
              <AVPlaceholder accent={avProjects[0].accent} tool={avProjects[0].tool} />
            )}
            <div className="p-7 md:flex md:items-start md:justify-between md:gap-8">
              <div>
                <div className="flex items-center gap-4 mb-2">
                  <span
                    className="font-mono uppercase"
                    style={{ fontSize: "9px", letterSpacing: "0.2em", color: "#22d3ee" }}
                  >
                    {avProjects[0].tool}
                  </span>
                  <span className="font-mono" style={{ fontSize: "9px", color: "#2E2E5A" }}>
                    {avProjects[0].year}
                  </span>
                </div>
                <h3 className="text-xl font-semibold" style={{ color: "#E2E2F2" }}>
                  {avProjects[0].title}
                </h3>
              </div>
              <p className="text-sm leading-relaxed max-w-sm mt-3 md:mt-0" style={{ color: "#6868A0" }}>
                {avProjects[0].description}
              </p>
            </div>
          </TiltCard>
        </RevealOnScroll>

        {/* Two-column */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {avProjects.slice(1).map((project, idx) => (
            <RevealOnScroll key={project.id} delay={200 + idx * 150}>
              <TiltCard>
                {project.embedSrc ? (
                  <iframe
                    src={project.embedSrc}
                    title={project.title}
                    className="w-full aspect-video"
                    allow="autoplay"
                  />
                ) : (
                  <AVPlaceholder accent={project.accent} tool={project.tool} />
                )}
                <div className="p-7">
                  <div className="flex items-center gap-4 mb-2">
                    <span
                      className="font-mono uppercase"
                      style={{ fontSize: "9px", letterSpacing: "0.2em", color: project.accent }}
                    >
                      {project.tool}
                    </span>
                    <span className="font-mono" style={{ fontSize: "9px", color: "#2E2E5A" }}>
                      {project.year}
                    </span>
                  </div>
                  <h3 className="text-lg font-semibold mb-3" style={{ color: "#E2E2F2" }}>
                    {project.title}
                  </h3>
                  <p className="text-sm leading-relaxed mb-5" style={{ color: "#6868A0" }}>
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="glass font-mono uppercase rounded-full px-2.5 py-1"
                        style={{ fontSize: "9px", letterSpacing: "0.12em", color: "#2E2E5A" }}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </TiltCard>
            </RevealOnScroll>
          ))}
        </div>

      </div>
    </section>
  );
}
