"use client";

import { useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import StretchHeading from "./stretch-heading";
import { skills, skillColors } from "@/lib/content";

const groupNames = [
  { key: "app", label: "Apps" },
  { key: "game", label: "Games and Web3" },
  { key: "web", label: "Web" },
  { key: "backend", label: "Backend and tools" },
] as const;

export default function About() {
  const boxRef = useRef<HTMLDivElement>(null);
  const [round, setRound] = useState(0);
  const [moved, setMoved] = useState(false);
  const reduce = useReducedMotion();

  return (
    <section id="about" aria-labelledby="about-title" className="bg-paper-2 py-24 md:py-32">
      <div className="wrap">
        <StretchHeading id="about-title" lines={["About me"]} />

        <div className="mt-14 grid gap-14 md:mt-20 lg:grid-cols-[minmax(0,34rem)_1fr] lg:gap-20">
          <div className="space-y-5 text-lg leading-relaxed">
            <p
              className="font-display text-2xl leading-snug md:text-3xl"
              style={{ fontVariationSettings: '"wdth" 95, "wght" 650' }}
            >
              I like working where games and money overlap. Games should be fun to play.
              Payments should feel like nothing happened.
            </p>
            <p className="text-ink-soft">
              At Bulkpe I&apos;ve built payment apps and developer tools for Indian businesses.
              For TokenXGames I built multiplayer games that run inside Telegram: game loops in
              Flame, TON wallets, matchmaking over WebSockets and the checkout that pays for it
              all.
            </p>
            <p className="text-ink-soft">
              I care about the details people feel without noticing: a button that responds on
              the first tap, a timer that never drifts, an error message that says what to do
              next.
            </p>
          </div>

          <div>
            <div className="flex items-baseline justify-between gap-4">
              <h3 className="font-display text-xl" style={{ fontVariationSettings: '"wdth" 110, "wght" 750' }}>
                What I work with
              </h3>
              <button
                type="button"
                onClick={() => {
                  setRound((r) => r + 1);
                  setMoved(false);
                }}
                className={`text-sm underline underline-offset-4 transition-opacity ${
                  moved ? "opacity-100" : "pointer-events-none opacity-0"
                }`}
                tabIndex={moved ? 0 : -1}
              >
                Tidy up
              </button>
            </div>
            <div
              ref={boxRef}
              className="relative mt-4 flex min-h-[340px] flex-wrap content-start gap-2.5 overflow-hidden rounded-[28px] border-2 border-dashed border-ink/20 bg-paper p-5 md:min-h-[380px] md:gap-3 md:p-6"
            >
              {skills.map((s, i) => {
                const c = skillColors[s.group];
                return (
                  <motion.span
                    key={`${round}-${s.name}`}
                    drag={!reduce}
                    dragConstraints={boxRef}
                    dragElastic={0.12}
                    dragTransition={{ bounceStiffness: 400, bounceDamping: 18 }}
                    onDragStart={() => setMoved(true)}
                    whileDrag={{ scale: 1.12, rotate: i % 2 ? 6 : -6, zIndex: 10 }}
                    initial={round > 0 ? { y: -30, opacity: 0 } : false}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: round > 0 ? i * 0.025 : 0 }}
                    className={`relative select-none rounded-full px-4 py-2 font-medium md:text-lg ${
                      reduce ? "" : "cursor-grab touch-none active:cursor-grabbing"
                    }`}
                    style={{ background: c.bg, color: c.fg }}
                  >
                    {s.name}
                  </motion.span>
                );
              })}
              {!reduce && !moved && (
                <span className="pointer-events-none absolute bottom-4 right-5 text-sm text-ink-soft">
                  These move. Try it.
                </span>
              )}
            </div>
            <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm text-ink-soft" aria-label="Colour key">
              {groupNames.map((g) => (
                <li key={g.key} className="flex items-center gap-2">
                  <span
                    className="h-3 w-3 rounded-full"
                    style={{ background: skillColors[g.key].bg }}
                    aria-hidden="true"
                  />
                  {g.label}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
