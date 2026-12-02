"use client";

import { useRef, useState } from "react";
import Image from "next/image";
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
        <div className="flex flex-col gap-10 xl:flex-row xl:items-end xl:justify-between">
          <StretchHeading id="about-title" lines={["About me"]} />
          <div className="relative aspect-[4/5] w-44 shrink-0 rotate-[2.5deg] overflow-hidden rounded-[24px] bg-white shadow-[0_30px_50px_-30px_rgba(21,23,61,0.55)] transition-transform duration-500 hover:rotate-0 sm:w-52 xl:w-60">
            <Image
              src="/images/aakash.jpg"
              alt="Aakash S, arms crossed, in a white shirt"
              fill
              sizes="(max-width: 640px) 176px, 240px"
              className="object-cover object-top"
            />
          </div>
        </div>

        <div className="mt-14 grid gap-14 md:mt-20 lg:grid-cols-[minmax(0,34rem)_1fr] lg:gap-20">
          <div className="space-y-5 text-lg leading-relaxed">
            <p
              className="font-display text-2xl leading-snug md:text-3xl"
              style={{ fontVariationSettings: '"wdth" 95, "wght" 650' }}
            >
              I build products end to end: the mobile app, the web dashboard and the API
              they both talk to.
            </p>
            <p className="text-ink-soft">
              Most of my work is Flutter and Next.js, with Node.js on the server. So far
              that has meant business banking apps and dashboards at Bulkpe, multiplayer games
              for TokenXGames, a learning platform with live classes, and product sites. The
              industry changes, the job doesn&apos;t: take a rough idea and ship something
              people open every day.
            </p>
            <p className="text-ink-soft">
              I care about the details people feel without noticing: a button that responds on
              the first tap, a page that loads before you think about it, an error message that says what to do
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
