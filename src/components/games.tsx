"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import StretchHeading from "./stretch-heading";
import { games, GAMES_LINK } from "@/lib/content";

const TILT = [0, -7, 6, -4, 8];
const SHIFT = [0, -18, 20, -10, 14];

export default function Games() {
  const [order, setOrder] = useState(() => games.map((_, i) => i));
  const [dir, setDir] = useState(1);
  const reduce = useReducedMotion();
  const current = games[order[0]];

  const next = () => {
    setDir(1);
    setOrder((o) => [...o.slice(1), o[0]]);
  };
  const prev = () => {
    setDir(-1);
    setOrder((o) => [o[o.length - 1], ...o.slice(0, -1)]);
  };

  return (
    <section
      id="games"
      aria-labelledby="games-title"
      className="on-dark relative rounded-t-[40px] bg-ink pb-24 pt-20 text-paper md:rounded-t-[64px] md:pb-32 md:pt-28"
    >
      <div className="wrap">
        <div className="grid gap-8 lg:grid-cols-[1fr_minmax(0,32rem)] lg:items-end">
          <StretchHeading id="games-title" lines={["Games on", "Telegram"]} className="text-paper" />
          <div className="text-lg leading-relaxed text-paper/75">
            <p>
              As a contract Flutter developer on TokenXGames, a gaming hub that runs as a
              Telegram Mini App, I built the arcade game engine, the wallet and payment flows
              (card and Apple Pay checkout inside Telegram) and multiplayer for Time War.
            </p>
            <p className="mt-4">
              Underneath: Telegram auth, a TON wallet, WebSocket events and one coin economy
              shared by every game. I handed it over to the incoming team mid-project.
            </p>
          </div>
        </div>

        <div className="mt-16 grid items-center gap-12 md:mt-24 lg:grid-cols-[1fr_1fr] lg:gap-20">
          {/* Deck */}
          <div
            className="relative order-1 mx-auto w-full max-w-[min(440px,82vw)] lg:order-2"
            role="group"
            aria-roledescription="carousel"
            aria-label="Games I built"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === "ArrowRight") next();
              if (e.key === "ArrowLeft") prev();
            }}
          >
            <div className="relative aspect-square">
              {order.map((gameIndex, depth) => {
                const game = games[gameIndex];
                const isTop = depth === 0;
                return (
                  <motion.div
                    key={game.id}
                    className={`absolute inset-0 overflow-hidden rounded-[28px] bg-[#0d0f2b] ring-1 ring-white/10 ${
                      isTop ? "cursor-grab active:cursor-grabbing" : ""
                    }`}
                    style={{ zIndex: games.length - depth, touchAction: isTop ? "pan-y" : "auto" }}
                    initial={false}
                    animate={{
                      x: reduce ? 0 : SHIFT[depth % SHIFT.length],
                      y: depth * -16,
                      scale: 1 - depth * 0.045,
                      rotate: reduce ? 0 : TILT[depth % TILT.length],
                      opacity: depth > 3 ? 0 : 1,
                    }}
                    transition={{ type: "spring", stiffness: 260, damping: 26 }}
                    drag={isTop ? "x" : false}
                    dragSnapToOrigin
                    dragElastic={0.6}
                    whileDrag={{ rotate: 0, scale: 1.03 }}
                    onDragEnd={(_, info) => {
                      if (Math.abs(info.offset.x) > 90 || Math.abs(info.velocity.x) > 500) {
                        next();
                      }
                    }}
                    aria-hidden={!isTop}
                  >
                    <Image
                      src={game.image}
                      alt={isTop ? `${game.title} artwork` : ""}
                      fill
                      draggable={false}
                      sizes="(max-width: 1024px) 82vw, 440px"
                      className="pointer-events-none object-cover"
                      priority={depth === 0}
                    />
                  </motion.div>
                );
              })}
            </div>
            <p className="mt-8 text-center text-sm text-paper/55">
              Drag the card aside, or use the arrows.
            </p>
          </div>

          {/* Detail */}
          <div className="order-2 lg:order-1">
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={prev}
                aria-label="Previous game"
                className="grid h-12 w-12 place-items-center rounded-full border border-paper/25 transition-colors hover:bg-paper hover:text-ink"
              >
                <ChevronLeft size={20} />
              </button>
              <button
                type="button"
                onClick={next}
                aria-label="Next game"
                className="grid h-12 w-12 place-items-center rounded-full border border-paper/25 transition-colors hover:bg-paper hover:text-ink"
              >
                <ChevronRight size={20} />
              </button>
              <span className="tabular ml-2 text-sm text-paper/55" aria-live="polite">
                {order[0] + 1} of {games.length}
              </span>
            </div>

            <div className="relative mt-8 min-h-[17rem] overflow-hidden">
              <AnimatePresence mode="wait" initial={false} custom={dir}>
                <motion.div
                  key={current.id}
                  custom={dir}
                  initial={reduce ? { opacity: 0 } : { opacity: 0, x: dir * 40 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={reduce ? { opacity: 0 } : { opacity: 0, x: dir * -40 }}
                  transition={{ duration: 0.28, ease: [0.2, 0.8, 0.2, 1] }}
                >
                  <p className="text-sm text-sun">{current.genre}</p>
                  <h3
                    className="font-display mt-2 text-5xl leading-[0.95] md:text-6xl"
                    style={{ fontVariationSettings: '"wdth" 118, "wght" 820' }}
                  >
                    {current.title}
                  </h3>
                  <p className="mt-5 text-xl leading-snug">{current.pitch}</p>
                  <p className="mt-4 max-w-[34rem] leading-relaxed text-paper/70">{current.detail}</p>
                  <ul className="mt-6 flex flex-wrap gap-2" aria-label="Built with">
                    {current.stack.map((s) => (
                      <li key={s} className="rounded-full border border-paper/20 px-3 py-1 text-sm text-paper/80">
                        {s}
                      </li>
                    ))}
                  </ul>
                </motion.div>
              </AnimatePresence>
            </div>

            <a
              href={GAMES_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-block rounded-full bg-sun px-6 py-3 font-medium text-ink transition-transform hover:-translate-y-0.5"
            >
              Play on Telegram
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
