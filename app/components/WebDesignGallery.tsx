"use client";

import { useRef, useState, useEffect } from "react";
import { motion, useScroll, useTransform, MotionValue } from "framer-motion";
import { createPortal } from "react-dom";

// ─── Project data ─────────────────────────────────────────────────────────────

type ProjectType = "figma" | "webflow";

type WebProject = {
  title: string;
  category: string;
  description: string;
  cover: string;
  type: ProjectType;
  embedSrc: string | null;
  liveUrl: string | null;
  tags: string[];
};

const WEB_PROJECTS: WebProject[] = [
  {
    title: "Papa Zola Movie",
    category: "Figma",
    description:
      'Use Figma to design the promotional poster for the movie "Papa Zola".',
    cover: "/web-projects/Figma-1.jpg",
    type: "figma",
    embedSrc:
      "https://www.figma.com/embed?embed_host=share&url=https://www.figma.com/proto/fAlwWkVOFzbVsdcLCjr7BZ/Untitled?node-id=1-3&t=HtDU6EPWRRcPsiEw-1&scaling=scale-down&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=1%3A3",
    liveUrl: null,
    tags: ["Figma", "UI Design", "Poster"],
  },
  {
    title: "Chat Application",
    category: "Figma",
    description: "Design a chat device using Figma.",
    cover: "/web-projects/Figma-2.jpg",
    type: "figma",
    embedSrc:
      "https://www.figma.com/embed?embed_host=share&url=https://www.figma.com/proto/fEg5cWfe2lUETZX46hSCYr/Chat-Application-UI-UX?node-id=110-6073&p=f&t=Sr2CSj7LJgtGZ1nc-1&scaling=scale-down&content-scaling=fixed&page-id=110%3A3348&starting-point-node-id=110%3A6073",
    liveUrl: null,
    tags: ["Figma", "UI/UX", "Chat App"],
  },
  {
    title: "Skintific",
    category: "Webflow",
    description: "Redesign the web design of Skintific using Webflow.",
    cover: "/web-projects/webflow-1.jpg",
    type: "webflow",
    embedSrc: null,
    liveUrl: "https://skintific-3a7403.webflow.io",
    tags: ["Webflow", "UI/UX", "Responsive"],
  },
];

// ─── Prototype modal (Figma iframe) ──────────────────────────────────────────

function PrototypeModal({
  title,
  src,
  onClose,
}: {
  title: string;
  src: string;
  onClose: () => void;
}) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  if (!mounted) return null;

  return createPortal(
    <div
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 9999,
        background: "rgba(7,7,18,0.97)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      {/* Close button */}
      <button
        onClick={onClose}
        data-cursor="hover"
        style={{
          position: "absolute",
          top: 20,
          right: 20,
          width: 44,
          height: 44,
          borderRadius: "50%",
          background: "rgba(255,255,255,0.08)",
          border: "1px solid rgba(255,255,255,0.16)",
          backdropFilter: "blur(8px)",
          WebkitBackdropFilter: "blur(8px)",
          color: "#E2E2F2",
          cursor: "pointer",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          zIndex: 1,
          transition: "background 0.2s ease",
        }}
        onMouseEnter={(e) =>
          (e.currentTarget.style.background = "rgba(255,255,255,0.18)")
        }
        onMouseLeave={(e) =>
          (e.currentTarget.style.background = "rgba(255,255,255,0.08)")
        }
        aria-label="Close prototype (Esc)"
      >
        <svg
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
        >
          <line x1="18" y1="6" x2="6" y2="18" />
          <line x1="6" y1="6" x2="18" y2="18" />
        </svg>
      </button>

      {/* Figma embed iframe — destroyed on unmount */}
      <iframe
        src={src}
        title={title}
        style={{
          width: "calc(100% - 40px)",
          height: "calc(100% - 40px)",
          border: "none",
          borderRadius: 8,
        }}
        allowFullScreen
      />
    </div>,
    document.body
  );
}

// ─── Stacked project card (desktop) ──────────────────────────────────────────

function ProjectCard({
  project,
  index,
  total,
  scrollYProgress,
}: {
  project: WebProject;
  index: number;
  total: number;
  scrollYProgress: MotionValue<number>;
}) {
  const [protoOpen, setProtoOpen] = useState(false);

  const isLast = index === total - 1;
  const start = index / total;
  const end = (index + 1) / total;
  const fadeStart = start + (end - start) * 0.6;

  const scale = useTransform(
    scrollYProgress,
    [start, end],
    isLast ? [1, 1] : [1, 0.85]
  );
  const opacity = useTransform(
    scrollYProgress,
    isLast ? [start, end] : [fadeStart, end],
    isLast ? [1, 1] : [1, 0]
  );
  const textY = useTransform(
    scrollYProgress,
    isLast ? [start, end] : [fadeStart, end],
    isLast ? [0, 0] : [0, -32]
  );

  const handleAction = () => {
    if (project.type === "figma" && project.embedSrc) {
      setProtoOpen(true);
    } else if (project.liveUrl) {
      window.open(project.liveUrl, "_blank", "noopener,noreferrer");
    }
  };

  const buttonLabel =
    project.type === "figma" ? "Play Prototype" : "Visit Site";
  const buttonIcon =
    project.type === "figma" ? (
      // Triangle / play icon
      <svg
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="currentColor"
        style={{ marginLeft: 3 }}
      >
        <polygon points="5,3 19,12 5,21" />
      </svg>
    ) : (
      // External link icon
      <svg
        width="17"
        height="17"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6" />
        <polyline points="15 3 21 3 21 9" />
        <line x1="10" y1="14" x2="21" y2="3" />
      </svg>
    );

  return (
    <>
      <motion.div
        style={{
          position: "absolute",
          inset: 0,
          scale,
          opacity,
          zIndex: total - index,
          transformOrigin: "center center",
          willChange: "transform, opacity",
        }}
      >
        {/* Cover image */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={project.cover}
          alt={project.title}
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            objectFit: "cover",
            display: "block",
          }}
        />

        {/* Dark vignette */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "linear-gradient(to top, rgba(7,7,18,0.75) 0%, rgba(7,7,18,0.18) 45%, rgba(7,7,18,0.06) 100%)",
          }}
        />

        {/* Index label — top right */}
        <div
          style={{
            position: "absolute",
            top: 32,
            right: 40,
            fontFamily: "var(--font-geist-mono), monospace",
            fontSize: "11px",
            letterSpacing: "0.2em",
            color: "rgba(255,255,255,0.35)",
          }}
        >
          {String(index + 1).padStart(2, "0")} /{" "}
          {String(total).padStart(2, "0")}
        </div>

        {/* Centre action button */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            gap: 14,
          }}
        >
          <div style={{ position: "relative", width: 80, height: 80 }}>
            <div
              style={{
                position: "absolute",
                top: "50%",
                left: "50%",
                width: 80,
                height: 80,
                borderRadius: "50%",
                border: "1px solid rgba(124,92,252,0.55)",
                animation: "pulse-ring 2.2s cubic-bezier(.2,.6,.4,1) infinite",
              }}
            />
            <div
              style={{
                position: "absolute",
                top: "50%",
                left: "50%",
                width: 80,
                height: 80,
                borderRadius: "50%",
                border: "1px solid rgba(0,212,170,0.35)",
                animation:
                  "pulse-ring 2.2s cubic-bezier(.2,.6,.4,1) 0.8s infinite",
              }}
            />
            <button
              onClick={handleAction}
              data-cursor="hover"
              style={{
                position: "absolute",
                inset: 0,
                borderRadius: "50%",
                background: "rgba(124,92,252,0.22)",
                border: "1.5px solid rgba(124,92,252,0.65)",
                backdropFilter: "blur(16px)",
                WebkitBackdropFilter: "blur(16px)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "#fff",
                cursor: "pointer",
                transition:
                  "background 0.3s ease, transform 0.3s cubic-bezier(.23,1,.32,1), box-shadow 0.3s ease",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = "rgba(124,92,252,0.5)";
                e.currentTarget.style.transform = "scale(1.12)";
                e.currentTarget.style.boxShadow =
                  "0 0 32px rgba(124,92,252,0.45)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = "rgba(124,92,252,0.22)";
                e.currentTarget.style.transform = "scale(1)";
                e.currentTarget.style.boxShadow = "none";
              }}
              aria-label={buttonLabel}
            >
              {buttonIcon}
            </button>
          </div>
          <span
            style={{
              fontFamily: "var(--font-geist-mono), monospace",
              fontSize: "11px",
              letterSpacing: "0.25em",
              textTransform: "uppercase",
              color: "rgba(255,255,255,0.65)",
            }}
          >
            {buttonLabel}
          </span>
        </div>

        {/* Bottom-left info panel with parallax */}
        <motion.div
          style={{
            y: textY,
            position: "absolute",
            bottom: 44,
            left: 44,
            maxWidth: 440,
          }}
        >
          <div
            style={{
              background: "rgba(7,7,18,0.28)",
              backdropFilter: "blur(20px)",
              WebkitBackdropFilter: "blur(20px)",
              border: "1px solid rgba(255,255,255,0.09)",
              borderRadius: 16,
              padding: "22px 28px",
            }}
          >
            <p
              style={{
                fontFamily: "var(--font-geist-mono), monospace",
                fontSize: "9px",
                letterSpacing: "0.32em",
                textTransform: "uppercase",
                color: "rgba(255,255,255,0.38)",
                marginBottom: 8,
              }}
            >
              {project.tags.join(" · ")}
            </p>
            <h3
              style={{
                fontSize: "clamp(1.5rem, 2.5vw, 2rem)",
                fontWeight: 900,
                letterSpacing: "-0.025em",
                color: "#fff",
                marginBottom: 8,
                lineHeight: 1.1,
              }}
            >
              {project.title}
            </h3>
            <p
              style={{
                fontSize: "13px",
                lineHeight: 1.65,
                color: "rgba(255,255,255,0.55)",
              }}
            >
              {project.description}
            </p>
          </div>
        </motion.div>
      </motion.div>

      {protoOpen && project.embedSrc && (
        <PrototypeModal
          title={project.title}
          src={project.embedSrc}
          onClose={() => setProtoOpen(false)}
        />
      )}
    </>
  );
}

// ─── Mobile card ──────────────────────────────────────────────────────────────

function MobileProjectCard({
  project,
  index,
  total,
}: {
  project: WebProject;
  index: number;
  total: number;
}) {
  const [protoOpen, setProtoOpen] = useState(false);

  const handleAction = () => {
    if (project.type === "figma" && project.embedSrc) {
      setProtoOpen(true);
    } else if (project.liveUrl) {
      window.open(project.liveUrl, "_blank", "noopener,noreferrer");
    }
  };

  const buttonLabel =
    project.type === "figma" ? "Play Prototype" : "Visit Site";

  return (
    <>
      <div
        style={{
          position: "relative",
          width: "100%",
          height: "65vw",
          minHeight: 260,
          borderRadius: 16,
          overflow: "hidden",
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={project.cover}
          alt={project.title}
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            objectFit: "cover",
          }}
        />
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "linear-gradient(to top, rgba(7,7,18,0.75) 0%, rgba(7,7,18,0.1) 60%, transparent 100%)",
          }}
        />

        {/* Index */}
        <div
          style={{
            position: "absolute",
            top: 16,
            right: 20,
            fontFamily: "var(--font-geist-mono), monospace",
            fontSize: "10px",
            letterSpacing: "0.2em",
            color: "rgba(255,255,255,0.35)",
          }}
        >
          {String(index + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
        </div>

        {/* Centre button */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            gap: 10,
          }}
        >
          <button
            onClick={handleAction}
            data-cursor="hover"
            style={{
              width: 64,
              height: 64,
              borderRadius: "50%",
              background: "rgba(124,92,252,0.3)",
              border: "1.5px solid rgba(124,92,252,0.7)",
              backdropFilter: "blur(16px)",
              WebkitBackdropFilter: "blur(16px)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "#fff",
              cursor: "pointer",
            }}
            aria-label={buttonLabel}
          >
            {project.type === "figma" ? (
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="currentColor"
                style={{ marginLeft: 2 }}
              >
                <polygon points="5,3 19,12 5,21" />
              </svg>
            ) : (
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6" />
                <polyline points="15 3 21 3 21 9" />
                <line x1="10" y1="14" x2="21" y2="3" />
              </svg>
            )}
          </button>
          <span
            style={{
              fontFamily: "var(--font-geist-mono), monospace",
              fontSize: "10px",
              letterSpacing: "0.22em",
              textTransform: "uppercase",
              color: "rgba(255,255,255,0.6)",
            }}
          >
            {buttonLabel}
          </span>
        </div>

        {/* Bottom text */}
        <div
          style={{ position: "absolute", bottom: 20, left: 16, right: 16 }}
        >
          <div
            style={{
              background: "rgba(7,7,18,0.32)",
              backdropFilter: "blur(16px)",
              WebkitBackdropFilter: "blur(16px)",
              border: "1px solid rgba(255,255,255,0.08)",
              borderRadius: 12,
              padding: "14px 18px",
            }}
          >
            <p
              style={{
                fontFamily: "var(--font-geist-mono), monospace",
                fontSize: "9px",
                letterSpacing: "0.25em",
                textTransform: "uppercase",
                color: "rgba(255,255,255,0.38)",
                marginBottom: 4,
              }}
            >
              {project.tags.join(" · ")}
            </p>
            <h3
              style={{
                fontSize: "1.1rem",
                fontWeight: 900,
                letterSpacing: "-0.02em",
                color: "#fff",
                marginBottom: 4,
              }}
            >
              {project.title}
            </h3>
            <p
              style={{
                fontSize: "12px",
                lineHeight: 1.55,
                color: "rgba(255,255,255,0.5)",
              }}
            >
              {project.description}
            </p>
          </div>
        </div>
      </div>

      {protoOpen && project.embedSrc && (
        <PrototypeModal
          title={project.title}
          src={project.embedSrc}
          onClose={() => setProtoOpen(false)}
        />
      )}
    </>
  );
}

// ─── Section ──────────────────────────────────────────────────────────────────

export default function WebDesignGallery() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  return (
    <section id="web-design">
      {/* Section header */}
      <div
        className="max-w-7xl mx-auto px-8"
        style={{ paddingTop: "6rem", paddingBottom: "4rem" }}
      >
        <p
          className="font-mono uppercase mb-4"
          style={{ fontSize: "10px", letterSpacing: "0.3em", color: "#6868A0" }}
        >
          05 — Web Design
        </p>
        <h2
          className="font-black leading-none"
          style={{
            fontSize: "clamp(2.5rem, 6vw, 5rem)",
            letterSpacing: "-0.03em",
            color: "#E2E2F2",
          }}
        >
          Design
          <br />
          <span className="gradient-text">Works</span>
        </h2>
      </div>

      {/* Desktop: full-screen stacked */}
      <div
        ref={containerRef}
        className="hidden md:block"
        style={{ height: `${WEB_PROJECTS.length * 100}vh`, position: "relative" }}
      >
        <div
          style={{
            position: "sticky",
            top: 0,
            height: "100vh",
            overflow: "hidden",
          }}
        >
          {WEB_PROJECTS.map((project, i) => (
            <ProjectCard
              key={project.title}
              project={project}
              index={i}
              total={WEB_PROJECTS.length}
              scrollYProgress={scrollYProgress}
            />
          ))}
        </div>
      </div>

      {/* Mobile: vertical cards */}
      <div
        className="md:hidden"
        style={{
          padding: "0 16px 48px",
          display: "flex",
          flexDirection: "column",
          gap: 12,
        }}
      >
        {WEB_PROJECTS.map((project, i) => (
          <MobileProjectCard
            key={project.title}
            project={project}
            index={i}
            total={WEB_PROJECTS.length}
          />
        ))}
      </div>
    </section>
  );
}
