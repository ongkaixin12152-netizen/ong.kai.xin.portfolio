"use client";

import { useEffect, useState } from "react";
import Particles, { initParticlesEngine } from "@tsparticles/react";
import { loadSlim } from "@tsparticles/slim";

export default function ParticlesBackground() {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    initParticlesEngine(async (engine) => {
      await loadSlim(engine);
    }).then(() => setReady(true));
  }, []);

  if (!ready) return null;

  return (
    <Particles
      id="tsparticles"
      style={{ position: "fixed", inset: 0, zIndex: 0, pointerEvents: "none" }}
      options={{
        background: { color: { value: "transparent" } },
        fpsLimit: 80,
        interactivity: {
          events: {
            onHover: { enable: true, mode: "grab" },
            resize:  { enable: true },
          },
          modes: {
            grab: {
              distance: 160,
              links: { opacity: 0.2 },
            },
          },
        },
        particles: {
          color: { value: "#ee009f" },
          links: {
            color:    "#0469f6",
            distance: 200,
            enable:   true,
            opacity:  0.6,
            width:    1,
          },
          move: {
            enable:    true,
            speed:     0.4,
            direction: "none",
            random:    true,
            straight:  false,
            outModes:  { default: "bounce" },
          },
          number: {
            value:   60,
            density: { enable: true },
          },
          opacity: {
            value: { min: 0.4, max: 0.5 },
            animation: { enable: true, speed: 0.5, sync: false },
          },
          shape: { type: "circle" },
          size:  { value: { min: 1.6, max: 2.4 } },
        },
        detectRetina: true,
      }}
    />
  );
}
