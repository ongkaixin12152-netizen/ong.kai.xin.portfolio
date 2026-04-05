"use client";

import { useRef, useState, useEffect } from "react";
import { motion, useScroll, useTransform, MotionValue } from "framer-motion";
import { createPortal } from "react-dom";

// ─── Game data ────────────────────────────────────────────────────────────────

type Game = {
  title: string;
  description: string;
  cover: string | null;
  src: string | null;
  disabled: boolean;
};

const GAMES: Game[] = [
  {
    title: "Market",
    description:
      "Find the treasures in the market and put the items back into the corresponding stores.",
    cover: "/unity-game1/game-cover-1.jpg",
    src: "/unity-game1/index.html",
    disabled: false,
  },
  {
    title: "Run Endless",
    description:
      "This is a fast-paced parkour game where players need to avoid obstacles, collect gold coins and push their limits in an ever-moving world.",
    cover: "/unity-game2/game-cover-2.jpg",
    src: "/unity-game2/index.html",
    disabled: false,
  },
  {
    title: "Viral",
    description: "Experimental Project — Under Development",
    cover: null,
    src: null,
    disabled: true,
  },
];

// ─── Full-screen game modal ───────────────────────────────────────────────────

function GameModal({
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
        background: "#000",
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
          background: "#333",
          border: "1px solid rgba(255,255,255,0.2)",
          WebkitBackdropFilter: "blur(8px)",
          color: "#fff",
          cursor: "pointer",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          zIndex: 1,
          transition: "background 0.2s ease",
        }}
        onMouseEnter={(e) =>
          (e.currentTarget.style.background = "rgba(255,255,255,0.22)")
        }
        onMouseLeave={(e) =>
          (e.currentTarget.style.background = "rgba(255,255,255,0.1)")
        }
        aria-label="Close game (Esc)"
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

      {/* iframe — destroyed when modal unmounts */}
      <iframe
        src={src}
        title={title}
        style={{ width: "100%", height: "100%", border: "none", display: "block" }}
        allow="autoplay; fullscreen; pointer-lock; microphone; clipboard-read; clipboard-write"
        allowFullScreen
      />
    </div>,
    document.body
  );
}

// ─── Stacked card (desktop) ───────────────────────────────────────────────────

function GameCard({
  game,
  index,
  total,
  scrollYProgress,
}: {
  game: Game;
  index: number;
  total: number;
  scrollYProgress: MotionValue<number>;
}) {
  const [modalOpen, setModalOpen] = useState(false);

  const isLast = index === total - 1;
  const start = index / total;
  const end = (index + 1) / total;

  // --- 1. 核心修复：定义一个极短的切换“死区” ---
  // 卡片只在自身区间的最后 10% 到 20% 之间进行切换
  const exitStart = start + (end - start) * 0.6;
  const exitEnd = end;

  // --- 2. 动画逻辑重写 ---

  // 透明度：快速归零
  const opacity = useTransform(
    scrollYProgress,
    [start, exitStart, exitEnd],
    [2, 2, 2] // 保持可见直到最后 20%，然后迅速消失
  );

  // y轴位移：把旧卡片向上“抽走”
  const y = useTransform(
    scrollYProgress,
    [start, exitStart, exitEnd],
    isLast ? ["0%", "0%", "0%"] : ["0%", "0%", "-100%"] // 非最后一张，在 exitEnd 处向上抽走 100%
  );

  // 文字位移：跟着卡片一起抽走
  const textY = useTransform(
    scrollYProgress,
    [start, exitStart, exitEnd],
    isLast ? [0, 0, 0] : [0, 0, -100]
  );
  return (
    <>
      <motion.div
        style={{
          position: "absolute",
          top: 0,
          bottom: 0,
          left: "50%",
          x: "-50%",
          
          // --- 修改这里 ---
          y,           // 应用上面定义的 y轴抽离动画
          opacity,     
          zIndex: total - index, // 层级依然关键

          // --- 删掉 scale ---
          // ----------------

          width: "90%",
          maxWidth: "1200px",
          transformOrigin: "center center",
          willChange: "transform, opacity",
          borderRadius: "32px",
          overflow: "hidden",
          backgroundColor: "#000",
        }}
      >
        {/* Background image or gradient */}
        {game.cover ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={game.cover}
            alt={game.title}
            style={{
              backgroundColor: "#000",
              position: "absolute",
              inset: 0,
              width: "100%",
              height: "100%",
              objectFit: "cover",
              display: "block",
            }}
          />
        ) : (
          <div
            style={{
              position: "absolute",
              inset: 0,
              background: "#121212",
            }}
          />
        )}

        {/* Dark vignette overlay */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "linear-gradient(to top, rgba(0,0,0,0.72) 0%, rgba(0,0,0,0.2) 45%, rgba(0,0,0,0.08) 100%)",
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

        {/* Centre action */}
        {game.disabled ? (
          <div
            style={{
              position: "absolute",
              inset: 0,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <div
              style={{
                padding: "12px 28px",
                borderRadius: 100,
                border: "1px solid rgba(255,255,255,0.12)",
                background: "rgba(255,255,255,0.04)",
                backdropFilter: "blur(8px)",
                WebkitBackdropFilter: "blur(8px)",
                fontFamily: "var(--font-geist-mono), monospace",
                fontSize: "11px",
                letterSpacing: "0.3em",
                textTransform: "uppercase",
                color: "rgba(255,255,255,0.35)",
              }}
            >
              Coming Soon
            </div>
          </div>
        ) : (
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
            {/* Pulsing ring button */}
            <div style={{ position: "relative", width: 80, height: 80 }}>
              <div
                style={{
                  position: "absolute",
                  top: "50%",
                  left: "50%",
                  width: 80,
                  height: 80,
                  borderRadius: "50%",
                  border: "1px solid rgba(124,92,252,0.6)",
                  animation:
                    "pulse-ring 2s cubic-bezier(.2,.6,.4,1) infinite",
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
                  border: "1px solid rgba(0,212,170,0.4)",
                  animation:
                    "pulse-ring 2s cubic-bezier(.2,.6,.4,1) 0.7s infinite",
                }}
              />
              <button
                onClick={() => setModalOpen(true)}
                data-cursor="hover"
                style={{
                  position: "absolute",
                  inset: 0,
                  borderRadius: "50%",
                 background: "#7C5CFC",
                  border: "1.5px solid rgba(124,92,252,0.7)",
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
                  e.currentTarget.style.background =
                    "rgba(124,92,252,0.5)";
                  e.currentTarget.style.transform = "scale(1.12)";
                  e.currentTarget.style.boxShadow =
                    "0 0 32px rgba(124,92,252,0.5)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background =
                    "rgba(124,92,252,0.22)";
                  e.currentTarget.style.transform = "scale(1)";
                  e.currentTarget.style.boxShadow = "none";
                }}
                aria-label={`Play ${game.title}`}
              >
                <svg
                  width="22"
                  height="22"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  style={{ marginLeft: 3 }}
                >
                  <polygon points="5,3 19,12 5,21" />
                </svg>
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
              Play Game
            </span>
          </div>
        )}

        {/* Bottom-left info panel with parallax */}
        <motion.div
          style={{
            y: textY, // 这里的 textY 必须对应上面的变量名
            position: "absolute",
            bottom: 44,
            left: 44,
            maxWidth: 420,
            zIndex: 10,
  }}
        >
          <div
           style={{
      background: "rgba(18, 18, 18, 0.9)", // 稍微带一点点透明度，增加高级感
      border: "1px solid rgba(255, 255, 255, 0.1)",
      borderRadius: 20, // 圆角加大一点，配合外层大卡片
      padding: "20px 24px",
      boxShadow: "0 10px 30px rgba(0,0,0,0.5)", // 增加阴影，让它浮起来
   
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
              Unity · WebGL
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
              {game.title}
            </h3>
            <p
              style={{
                fontSize: "13px",
                lineHeight: 1.65,
                color: "rgba(255,255,255,0.55)",
              }}
            >
              {game.description}
            </p>
          </div>
        </motion.div>
      </motion.div>

      {modalOpen && game.src && (
        <GameModal
          title={game.title}
          src={game.src}
          onClose={() => setModalOpen(false)}
        />
      )}
    </>
  );
}

// ─── Mobile card ──────────────────────────────────────────────────────────────

function MobileGameCard({
  game,
  index,
  total,
}: {
  game: Game;
  index: number;
  total: number;
}) {
  const [modalOpen, setModalOpen] = useState(false);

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
        {game.cover ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={game.cover}
            alt={game.title}
            style={{
              position: "absolute",
              inset: 0,
              width: "100%",
              height: "100%",
              objectFit: "cover",
            }}
          />
        ) : (
          <div
            style={{
              position: "absolute",
              inset: 0,
              background:
                "linear-gradient(135deg, #0D0D2B 0%, #1C0A3B 50%, #0A0A1A 100%)",
            }}
          />
        )}
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "linear-gradient(to top, rgba(0,0,0,0.72) 0%, rgba(0,0,0,0.1) 60%, transparent 100%)",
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

        {/* Action */}
        {game.disabled ? (
          <div
            style={{
              position: "absolute",
              inset: 0,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <div
              style={{
                padding: "10px 22px",
                borderRadius: 100,
                border: "1px solid rgba(255,255,255,0.12)",
                background: "rgba(255,255,255,0.04)",
                backdropFilter: "blur(8px)",
                WebkitBackdropFilter: "blur(8px)",
                fontFamily: "var(--font-geist-mono), monospace",
                fontSize: "10px",
                letterSpacing: "0.25em",
                textTransform: "uppercase",
                color: "rgba(255,255,255,0.35)",
              }}
            >
              Coming Soon
            </div>
          </div>
        ) : (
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
              onClick={() => setModalOpen(true)}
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
              aria-label={`Play ${game.title}`}
            >
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="currentColor"
                style={{ marginLeft: 2 }}
              >
                <polygon points="5,3 19,12 5,21" />
              </svg>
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
              Play Game
            </span>
          </div>
        )}

        {/* Bottom text */}
        <div
          style={{
            position: "absolute",
            bottom: 20,
            left: 16,
            right: 16,
          }}
        >
          <div
            style={{
              background: "rgba(0,0,0,0.28)",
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
                letterSpacing: "0.28em",
                textTransform: "uppercase",
                color: "rgba(255,255,255,0.38)",
                marginBottom: 4,
              }}
            >
              Unity · WebGL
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
              {game.title}
            </h3>
            <p
              style={{
                fontSize: "12px",
                lineHeight: 1.55,
                color: "rgba(255,255,255,0.5)",
              }}
            >
              {game.description}
            </p>
          </div>
        </div>
      </div>

      {modalOpen && game.src && (
        <GameModal
          title={game.title}
          src={game.src}
          onClose={() => setModalOpen(false)}
        />
      )}
    </>
  );
}



// ─── Section ──────────────────────────────────────────────────────────────────

export default function GameSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  return (
    <section id="game">
      {/* 标题部分可以保留 */}
      <div className="max-w-7xl mx-auto px-8" style={{ paddingTop: "6rem", paddingBottom: "4rem" }}>
        <h2 className="font-black" style={{ fontSize: "5rem", color: "#E2E2F2" }}>
          Interactive <span className="gradient-text">Games</span>
        </h2>
      </div>

      {/* 只有这一段是需要的：卡片滚动容器 */}
      <div
        ref={containerRef}
        style={{ height: `${GAMES.length * 100}vh`, position: "relative" }}
      >
        <div
          style={{
            position: "sticky",
            top: "7.5vh",
            height: "85vh",
            overflow: "hidden",
          }}
        >
          {GAMES.map((game, i) => (
            <GameCard
              key={game.title}
              game={game}
              index={i}
              total={GAMES.length}
              scrollYProgress={scrollYProgress}
            />
          ))}
        </div>
      </div>

      {/* 下面不要再写任何 GAMES.map 了！直接结束 section */}
    </section>
  );
}