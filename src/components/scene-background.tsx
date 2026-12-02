"use client";

import { useEffect, useRef } from "react";

export default function SceneBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let raf = 0;
    let width = 0;
    let height = 0;
    const particles: { x: number; y: number; z: number; s: number }[] = [];

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width;
      canvas.height = height;
    };

    const seed = () => {
      particles.length = 0;
      const count = Math.min(90, Math.floor((width * height) / 18000));
      for (let i = 0; i < count; i++) {
        particles.push({
          x: Math.random() * width,
          y: Math.random() * height,
          z: Math.random() * 1.2 + 0.2,
          s: Math.random() * 1.6 + 0.4,
        });
      }
    };

    const draw = (t: number) => {
      ctx.clearRect(0, 0, width, height);

      const g = ctx.createRadialGradient(
        width * 0.7,
        height * 0.2,
        0,
        width * 0.5,
        height * 0.4,
        Math.max(width, height) * 0.75
      );
      g.addColorStop(0, "rgba(0, 232, 255, 0.07)");
      g.addColorStop(0.45, "rgba(200, 255, 61, 0.03)");
      g.addColorStop(1, "rgba(3, 5, 8, 0)");
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, width, height);

      for (const p of particles) {
        p.y -= 0.15 * p.z;
        if (p.y < -10) {
          p.y = height + 10;
          p.x = Math.random() * width;
        }
        const pulse = 0.4 + Math.sin(t * 0.002 + p.x) * 0.25;
        ctx.beginPath();
        ctx.fillStyle = `rgba(0, 232, 255, ${0.25 * p.z * pulse})`;
        ctx.arc(p.x, p.y, p.s * p.z, 0, Math.PI * 2);
        ctx.fill();
      }

      raf = requestAnimationFrame(draw);
    };

    resize();
    seed();
    raf = requestAnimationFrame(draw);
    window.addEventListener("resize", () => {
      resize();
      seed();
    });

    return () => {
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="absolute inset-0 bg-[var(--void)]" />
      <div
        className="absolute inset-x-0 bottom-[-20%] h-[70%] opacity-40"
        style={{
          backgroundImage:
            "linear-gradient(rgba(0,232,255,0.35) 1px, transparent 1px), linear-gradient(90deg, rgba(0,232,255,0.25) 1px, transparent 1px)",
          backgroundSize: "56px 56px",
          transform: "perspective(700px) rotateX(62deg)",
          transformOrigin: "center top",
          maskImage: "linear-gradient(to bottom, transparent, black 30%, transparent)",
          WebkitMaskImage:
            "linear-gradient(to bottom, transparent, black 30%, transparent)",
        }}
      />
      <div className="absolute left-[12%] top-[18%] h-64 w-64 rounded-full bg-[var(--cyan)]/10 blur-[100px] animate-float-orb" />
      <div
        className="absolute right-[8%] top-[40%] h-72 w-72 rounded-full bg-[var(--lime)]/10 blur-[110px] animate-float-orb"
        style={{ animationDelay: "1.5s" }}
      />
      <div
        className="absolute bottom-[10%] left-[40%] h-48 w-48 rounded-full bg-[var(--coral)]/10 blur-[90px] animate-float-orb"
        style={{ animationDelay: "3s" }}
      />
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />
      <div className="scanlines absolute inset-0 opacity-40" />
      <div className="noise-overlay absolute inset-0" />
    </div>
  );
}
