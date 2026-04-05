"use client";

import { useEffect, useRef } from "react";

export default function AnimatedBackground() {
  const orb1Ref = useRef<HTMLDivElement>(null);
  const orb2Ref = useRef<HTMLDivElement>(null);
  const orb3Ref = useRef<HTMLDivElement>(null);

  const targetX = useRef(0);
  const targetY = useRef(0);
  const currentX = useRef(0);
  const currentY = useRef(0);
  const rafId = useRef<number | null>(null);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      // Normalize to -1 to 1
      targetX.current = (e.clientX / window.innerWidth) * 2 - 1;
      targetY.current = (e.clientY / window.innerHeight) * 2 - 1;
    };

    const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

    const animate = () => {
      currentX.current = lerp(currentX.current, targetX.current, 0.04);
      currentY.current = lerp(currentY.current, targetY.current, 0.04);

      const x = currentX.current;
      const y = currentY.current;

      if (orb1Ref.current) {
        orb1Ref.current.style.transform = `translate(${x * 40}px, ${y * 40}px)`;
      }
      if (orb2Ref.current) {
        orb2Ref.current.style.transform = `translate(${-x * 25}px, ${-y * 25}px)`;
      }
      if (orb3Ref.current) {
        orb3Ref.current.style.transform = `translate(${x * 15}px, ${y * 15}px)`;
      }

      rafId.current = requestAnimationFrame(animate);
    };

    window.addEventListener("mousemove", handleMouseMove);
    rafId.current = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      if (rafId.current !== null) {
        cancelAnimationFrame(rafId.current);
      }
    };
  }, []);

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 0,
        pointerEvents: "none",
        overflow: "hidden",
      }}
    >
      {/* Orb 1 — Violet */}
      <div
        ref={orb1Ref}
        style={{
          position: "absolute",
          width: 700,
          height: 700,
          borderRadius: "50%",
          background: "radial-gradient(circle at center, #7C5CFC 0%, transparent 70%)",
          top: -200,
          left: -200,
          opacity: 0.18,
          filter: "blur(80px)",
          animation: "orb1 22s ease-in-out infinite",
        }}
      />

      {/* Orb 2 — Mint */}
      <div
        ref={orb2Ref}
        style={{
          position: "absolute",
          width: 500,
          height: 500,
          borderRadius: "50%",
          background: "radial-gradient(circle at center, #00D4AA 0%, transparent 70%)",
          bottom: -100,
          right: -100,
          opacity: 0.14,
          filter: "blur(80px)",
          animation: "orb2 28s ease-in-out infinite",
        }}
      />

      {/* Orb 3 — Coral */}
      <div
        ref={orb3Ref}
        style={{
          position: "absolute",
          width: 350,
          height: 350,
          borderRadius: "50%",
          background: "radial-gradient(circle at center, #FF4D6D 0%, transparent 70%)",
          top: "40%",
          left: "55%",
          opacity: 0.10,
          filter: "blur(80px)",
          animation: "orb3 35s ease-in-out infinite",
        }}
      />

      {/* Noise overlay */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          opacity: 0.03,
          mixBlendMode: "overlay",
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='1'/%3E%3C/svg%3E")`,
          backgroundRepeat: "repeat",
          backgroundSize: "128px 128px",
        }}
      />
    </div>
  );
}
