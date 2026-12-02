"use client";

import { useCallback, useEffect, useRef, useState } from "react";

type Phase = "idle" | "running" | "done";

const TARGET = 3000;
const VISIBLE_FOR = 1000;
const TIMEOUT = 6000;
const LOOP = 4000;
const R = 84;
const C = 2 * Math.PI * R;
const BEST_KEY = "ak-clock-best";

function verdict(elapsed: number) {
  if (elapsed >= TIMEOUT) return "The clock gave up waiting.";
  const off = Math.abs(elapsed - TARGET);
  if (off <= 15) return "Frame-perfect.";
  if (off <= 60) return "Sharp. Can you get under 15 ms?";
  if (off <= 200) return "Close. Go again.";
  return "Not quite. Count it out in your head.";
}

export default function ClockGame() {
  const [phase, setPhase] = useState<Phase>("idle");
  const [blind, setBlind] = useState(false);
  const [elapsed, setElapsed] = useState<number | null>(null);
  const [best, setBest] = useState<number | null>(null);

  const startRef = useRef(0);
  const rafRef = useRef(0);
  const blindRef = useRef(false);
  const numRef = useRef<HTMLSpanElement>(null);
  const arcRef = useRef<SVGCircleElement>(null);
  const handRef = useRef<SVGGElement>(null);
  const keyAt = useRef(-Infinity);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(BEST_KEY);
      // Read after hydration on purpose: the server can't know the saved score.
      // eslint-disable-next-line react-hooks/set-state-in-effect
      if (saved) setBest(Number(saved));
    } catch {
      /* storage unavailable, best score just won't persist */
    }
    return () => cancelAnimationFrame(rafRef.current);
  }, []);

  const draw = (ms: number) => {
    if (numRef.current) numRef.current.textContent = (ms / 1000).toFixed(3);
    const frac = Math.min(ms / LOOP, 1);
    if (arcRef.current) arcRef.current.style.strokeDashoffset = String(C * (1 - frac));
    if (handRef.current) handRef.current.style.transform = `rotate(${(ms / LOOP) * 360}deg)`;
  };

  const stop = useCallback((ms: number) => {
    cancelAnimationFrame(rafRef.current);
    const final = Math.min(ms, TIMEOUT);
    draw(final);
    setBlind(false);
    blindRef.current = false;
    setElapsed(final);
    setPhase("done");
    if (final < TIMEOUT) {
      const off = Math.abs(final - TARGET);
      setBest((prev) => {
        if (prev !== null && prev <= off) return prev;
        try {
          window.localStorage.setItem(BEST_KEY, String(off));
        } catch {
          /* ignore */
        }
        return off;
      });
    }
  }, []);

  const start = useCallback(() => {
    startRef.current = performance.now();
    blindRef.current = false;
    setBlind(false);
    setElapsed(null);
    setPhase("running");
    const loop = (now: number) => {
      const ms = now - startRef.current;
      if (ms >= TIMEOUT) {
        stop(TIMEOUT);
        return;
      }
      draw(ms);
      if (ms > VISIBLE_FOR && !blindRef.current) {
        blindRef.current = true;
        setBlind(true);
      }
      rafRef.current = requestAnimationFrame(loop);
    };
    rafRef.current = requestAnimationFrame(loop);
  }, [stop]);

  const press = () => {
    if (phase === "running") stop(performance.now() - startRef.current);
    else start();
  };

  const off = elapsed !== null ? elapsed - TARGET : 0;
  const close = elapsed !== null && Math.abs(off) <= 60;
  const arcColor = phase === "done" ? (close ? "var(--mint)" : "var(--tomato)") : "var(--paper)";

  return (
    <div className="on-dark relative rounded-[32px] bg-ink p-5 text-paper shadow-[0_30px_60px_-30px_rgba(21,23,61,0.6)] sm:p-7">
      <h2 className="font-display text-xl" style={{ fontVariationSettings: '"wdth" 115, "wght" 750' }}>
        Stop at exactly 3.000
      </h2>
      <p className="mt-1 text-sm text-paper/65">The numbers vanish after one second.</p>

      <div className="relative mx-auto my-3 aspect-square w-full max-w-[190px]">
        <svg viewBox="0 0 200 200" className="h-full w-full" aria-hidden="true">
          <circle cx="100" cy="100" r={R} fill="none" stroke="rgba(237,239,245,0.12)" strokeWidth="10" />
          {/* quarter ticks */}
          {[0, 90, 180, 270].map((a) => (
            <line
              key={a}
              x1="100"
              y1="8"
              x2="100"
              y2="18"
              stroke="rgba(237,239,245,0.35)"
              strokeWidth="2"
              transform={`rotate(${a} 100 100)`}
            />
          ))}
          <circle
            ref={arcRef}
            cx="100"
            cy="100"
            r={R}
            fill="none"
            stroke={arcColor}
            strokeWidth="10"
            strokeLinecap="round"
            strokeDasharray={C}
            strokeDashoffset={C}
            transform="rotate(-90 100 100)"
            style={{
              opacity: blind ? 0 : 1,
              transition: "opacity 0.4s ease, stroke 0.3s ease",
            }}
          />
          {/* target marker at 3 of 4 seconds */}
          <g transform="rotate(270 100 100)">
            <rect x="94" y="2" width="12" height="22" rx="4" fill="var(--sun)" />
          </g>
          <g
            ref={handRef}
            style={{
              transformOrigin: "100px 100px",
              opacity: blind ? 0 : 1,
              transition: "opacity 0.4s ease",
            }}
          >
            <circle cx="100" cy={100 - R} r="9" fill={arcColor} stroke="var(--ink)" strokeWidth="3" />
          </g>
        </svg>
        <div className="absolute inset-0 grid place-items-center">
          <span
            ref={numRef}
            className="tabular font-display text-5xl sm:text-6xl"
            style={{
              fontVariationSettings: '"wdth" 75, "wght" 800',
              filter: blind ? "blur(10px)" : "none",
              opacity: blind ? 0.35 : 1,
              transition: "filter 0.4s ease, opacity 0.4s ease",
            }}
          >
            0.000
          </span>
        </div>
      </div>

      <p aria-live="polite" className="min-h-[2.75rem] text-center text-sm">
        {phase === "done" && elapsed !== null ? (
          <>
            <span className="block font-medium">{verdict(elapsed)}</span>
            {elapsed < TIMEOUT && (
              <span className="text-paper/65">
                {Math.abs(off) < 0.5
                  ? "Dead on."
                  : `${(Math.abs(off) / 1000).toFixed(3)} s ${off < 0 ? "early" : "late"}`}
              </span>
            )}
          </>
        ) : phase === "running" ? (
          <span className="text-paper/65">Press again when you think it&apos;s 3 seconds.</span>
        ) : (
          <span className="text-paper/65">A pocket version of Time War, one of my games.</span>
        )}
      </p>

      <button
        type="button"
        onPointerDown={(e) => {
          if (e.button !== 0) return;
          press();
        }}
        onClick={(e) => {
          // Screen readers activate buttons with a synthetic click and no pointer.
          if (e.detail === 0 && performance.now() - keyAt.current > 400) press();
        }}
        onKeyDown={(e) => {
          if ((e.key === " " || e.key === "Enter") && !e.repeat) {
            e.preventDefault();
            keyAt.current = performance.now();
            press();
          }
        }}
        className={`mt-3 w-full touch-manipulation select-none rounded-2xl px-5 py-4 font-display text-lg transition-[transform,background-color] duration-150 active:scale-[0.98] ${
          phase === "running" ? "bg-tomato text-ink" : "bg-sun text-ink"
        }`}
        style={{ fontVariationSettings: '"wdth" 120, "wght" 800' }}
      >
        {phase === "running" ? "Stop" : phase === "done" ? "Try again" : "Start the clock"}
      </button>
      <p className="mt-3 text-center text-xs text-paper/55">
        Your best: {best === null ? "no tries yet" : `${(best / 1000).toFixed(3)} s off`}
      </p>
    </div>
  );
}
