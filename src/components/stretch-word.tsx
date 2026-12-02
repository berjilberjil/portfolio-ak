"use client";

import { useEffect, useRef } from "react";

/**
 * A word whose letters swell toward the pointer on the variable width and
 * weight axes. Total width stays roughly constant because the widths are
 * normalised around a mean of 100. Without a pointer, a slow wave runs
 * through the letters instead.
 */
export default function StretchWord({ text }: { text: string }) {
  const rootRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const letters = Array.from(root.querySelectorAll<HTMLSpanElement>("[data-letter]"));
    const n = letters.length;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const apply = (influence: number[]) => {
      const widths = influence.map((v) => 62 + v * 88);
      const mean = widths.reduce((a, b) => a + b, 0) / n;
      letters.forEach((el, i) => {
        const w = Math.min(150, Math.max(50, (widths[i] * 100) / mean));
        const wght = 420 + influence[i] * 480;
        el.style.fontVariationSettings = `"wdth" ${w.toFixed(1)}, "wght" ${wght.toFixed(0)}`;
      });
    };

    if (reduce) {
      apply(new Array(n).fill(0.6));
      return;
    }

    const current = new Array(n).fill(0.4);
    let pointerX: number | null = null;
    let lastMove = -Infinity;
    let visible = true;
    let raf = 0;

    const onMove = (e: PointerEvent) => {
      pointerX = e.clientX;
      lastMove = performance.now();
    };

    const tick = (t: number) => {
      raf = requestAnimationFrame(tick);
      if (!visible) return;
      const rect = root.getBoundingClientRect();
      const idle = pointerX === null || t - lastMove > 2200;
      const focus = idle
        ? (Math.sin(t / 1300) * 0.5 + 0.5) * (n - 1)
        : ((pointerX! - rect.left) / rect.width) * n - 0.5;
      for (let i = 0; i < n; i++) {
        const target = Math.exp(-((i - focus) ** 2) / 1.8);
        current[i] += (target - current[i]) * (idle ? 0.05 : 0.14);
      }
      apply(current);
    };

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
    });
    io.observe(root);
    window.addEventListener("pointermove", onMove, { passive: true });
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      window.removeEventListener("pointermove", onMove);
    };
  }, []);

  return (
    <span ref={rootRef} aria-hidden="true" className="flex select-none">
      {text.split("").map((ch, i) => (
        <span key={i} className="inline-block overflow-hidden pb-[0.06em]">
          <span
            data-letter
            className="animate-rise inline-block"
            style={{
              animationDelay: `${120 + i * 70}ms`,
              fontVariationSettings: '"wdth" 100, "wght" 600',
            }}
          >
            {ch}
          </span>
        </span>
      ))}
    </span>
  );
}
