"use client";

import { useEffect, useRef, useState } from "react";

const CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^";

interface ScrambleTextProps {
  text: string;
  className?: string;
  delay?: number;
}

export default function ScrambleText({
  text,
  className,
  delay = 200,
}: ScrambleTextProps) {
  const [display, setDisplay] = useState(text);
  const containerRef = useRef<HTMLSpanElement>(null);
  const hasStarted = useRef(false);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    let rafId: number;

    const runScramble = () => {
      if (hasStarted.current) return;
      hasStarted.current = true;

      const totalFrames = text.length * 3 + 5;
      let frame = 0;

      const tick = () => {
        frame++;
        const result = text
          .split("")
          .map((char, i) => {
            if (char === " ") return " ";
            if (frame >= i * 3) return char;
            return CHARS[Math.floor(Math.random() * CHARS.length)];
          })
          .join("");

        setDisplay(result);

        if (frame < totalFrames) {
          rafId = requestAnimationFrame(tick);
        } else {
          setDisplay(text);
        }
      };

      setTimeout(() => {
        rafId = requestAnimationFrame(tick);
      }, delay);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          runScramble();
        }
      },
      { threshold: 0.1 }
    );

    observer.observe(el);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(rafId);
    };
  }, [text, delay]);

  return (
    <span ref={containerRef} className={className}>
      {display}
    </span>
  );
}
