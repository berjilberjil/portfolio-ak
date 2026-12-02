"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { X, ExternalLink } from "lucide-react";

interface Project {
  id: number;
  title: string;
  tag: string;
  shortDescription: string;
  longDescription: string;
  imageUrl: string;
  projectLink: string;
  additionalLink?: string;
  stack?: string[];
}

const works: Project[] = [
  {
    id: 1,
    title: "TokenXGames Platform",
    tag: "Web3 · Telegram",
    shortDescription:
      "TON-powered gaming hub — wallets, PvP arenas, leaderboards & coin economy inside Telegram.",
    longDescription:
      "Contract Flutter developer on the TokenXGames Telegram Mini App: built the arcade game engine, wallet and payment flows (card and Apple Pay checkout inside Telegram) and Time War multiplayer features, on a platform with Telegram auth, TON wallet, real-time WebSocket events and a shared coin economy across games. Handed over to the incoming team mid-project. Stack includes Flutter Web, Flame, GetX, Dio, and TON utilities.",
    imageUrl: "/images/tokenx-logo.png",
    projectLink: "https://t.me/TokenXGamesBot/games",
    additionalLink: "https://t.me/tokenxgames",
    stack: ["Flutter", "TON", "Flame", "WebSocket"],
  },
  {
    id: 2,
    title: "Turrent Run",
    tag: "Survival · Tower Defense",
    shortDescription:
      "Sci-fi survival run — deploy turrets, dodge fire, collect coins, beat mech waves.",
    longDescription:
      "Turrent Run (Dodge & Collect) is a fast-paced arena game with CustomPainter/Flame physics, progressive stages, coin collection, and live session scoring synced to the TokenXGames backend. Playable instantly as a Telegram Mini App — no install required.",
    imageUrl:
      "https://res.cloudinary.com/dvwor589u/image/upload/q_auto/f_auto/v1779769424/turrentrun-tn_g2kpaf.png",
    projectLink: "https://t.me/TokenXGamesBot/games",
    stack: ["Flame", "Flutter Web", "Telegram"],
  },
  {
    id: 3,
    title: "Tic Ton",
    tag: "PvP · Strategy",
    shortDescription:
      "High-stakes Tic-Tac-Toe on TON — real-time PvP, rooms, and ranked battles.",
    longDescription:
      "Tic Ton elevates classic X/O into blockchain-native PvP: matchmaking rooms, live turn sync, coin bets, and TokenXGames wallet integration. Built for Telegram WebApp with polished HUD UX and competitive flow.",
    imageUrl:
      "https://res.cloudinary.com/dvwor589u/image/upload/q_auto/f_auto/v1779769422/ticton-tn_fdifrz.png",
    projectLink: "https://t.me/TokenXGamesBot/games",
    stack: ["Flutter", "Realtime", "TON"],
  },
  {
    id: 4,
    title: "Time War",
    tag: "Reflex · Multiplayer",
    shortDescription:
      "Timing duel game — press, hold, stop the clock, outplay bots & humans.",
    longDescription:
      "Time War is a precision reflex / timing battle with bot ladders, room invites, coin stakes, audio feedback, and deep in-game UX (how-to-play, settings, leaderboards). Fully wired into TokenXGames auth and wallet systems.",
    imageUrl: "/images/time-war.png",
    projectLink: "https://t.me/TokenXGamesBot/games",
    stack: ["Flutter", "GetX", "Audio"],
  },
  {
    id: 5,
    title: "TokenXGames Website",
    tag: "Next.js · Marketing",
    shortDescription:
      "Immersive game discovery site with trailers, news hubs, and play CTAs.",
    longDescription:
      "Designed and shipped the TokenXGames marketing experience in Next.js — cinematic hero carousels, per-game detail pages (Turrent Run, Tic Ton, Rollix, QuadGo, Gemmon, Dotmino, PoolDash), news lanes, and Telegram deep-links.",
    imageUrl:
      "https://res.cloudinary.com/dvwor589u/image/upload/q_auto/f_auto/v1779769698/ticton_uxj83i.png",
    projectLink: "https://t.me/tokenxgames",
    stack: ["Next.js", "Tailwind", "Video"],
  },
  {
    id: 6,
    title: "QuadGo & Arena Suite",
    tag: "Board · Multiplayer",
    shortDescription:
      "Ludo-style racing plus dice/board modes expanding the TokenXGames roster.",
    longDescription:
      "Expanded the platform with QuadGo (4-player race), Rollix dice battles, and related lobby/matchmaking UI — shared assets, coin economy, and Telegram distribution so every new title launches into the same player base.",
    imageUrl:
      "https://res.cloudinary.com/dvwor589u/image/upload/q_auto/f_auto/v1779769420/quadgo-tn_eorpas.png",
    projectLink: "https://t.me/TokenXGamesBot/games",
    stack: ["Flutter", "Multiplayer", "HUD"],
  },
  {
    id: 7,
    title: "Blynk — Pay with Credit Card",
    tag: "Fintech",
    shortDescription:
      "Vendor payments via credit card at 1% — instant business payouts.",
    longDescription:
      "Pay vendors and utility bills with a credit card through Blynk (formerly Bulkpe). Built Flutter surfaces for seamless business payments with cashback-style savings on every transaction.",
    imageUrl: "/images/blynk.png",
    projectLink:
      "https://play.google.com/store/apps/details?id=com.app.bulkpe&hl=en_IN",
    stack: ["Flutter", "Payments"],
  },
  {
    id: 8,
    title: "BillO — Bills & Rewards",
    tag: "Fintech",
    shortDescription:
      "One-tap bulk bill pay with lifetime cashback across 25+ services.",
    longDescription:
      "BillO turns everyday bill payments into rewards — electricity, mobile, water, gas and more — with a polished Flutter experience powered by Bulkpe rails.",
    imageUrl: "/images/billO.png",
    projectLink:
      "https://play.google.com/store/apps/details?id=com.bulkpe.billO&hl=en_IN",
    stack: ["Flutter", "BBPS"],
  },
  {
    id: 9,
    title: "Bulkpe WebApp",
    tag: "Fintech · Web",
    shortDescription:
      "End-to-end banking & payments suite for growing businesses.",
    longDescription:
      "Business collections and payments web experience — scale-ready UI for current accounts, payouts, and ops workflows used by Indian SMBs.",
    imageUrl: "https://bulkpe.in/assets/three_phone.webp",
    projectLink: "https://app.bulkpe.in/",
    stack: ["Next.js", "Flutter Web"],
  },
  {
    id: 10,
    title: "DPCC App & WebApp",
    tag: "EdTech",
    shortDescription:
      "LMS with live classes, quizzes, and interactive learning tools.",
    longDescription:
      "Front-end for DP Career Connect — live classes, quizzes, and a fast learning UX across mobile and web.",
    imageUrl: "/images/dp-mockup.jpg",
    projectLink:
      "https://play.google.com/store/apps/details?id=com.app.dpcareerconnect&hl=en",
    additionalLink: "https://joindpcc.click",
    stack: ["Flutter", "LMS"],
  },
];

function WorkCard({ work, onClick }: { work: Project; onClick: () => void }) {
  return (
    <motion.article
      className="hud-panel hud-clip group cursor-pointer overflow-hidden"
      whileHover={{ y: -6 }}
      transition={{ type: "spring", stiffness: 320, damping: 22 }}
      onClick={onClick}
    >
      <div className="relative h-52 overflow-hidden md:h-60">
        <Image
          src={work.imageUrl}
          alt={work.title}
          fill
          sizes="(max-width: 768px) 100vw, 50vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[var(--void)] via-transparent to-transparent" />
        <span className="absolute left-4 top-4 rounded border border-[var(--line)] bg-black/50 px-2 py-1 font-display text-[10px] uppercase tracking-widest text-[var(--lime)] backdrop-blur-sm">
          {work.tag}
        </span>
      </div>
      <div className="p-5 md:p-6">
        <h3 className="font-display text-lg font-semibold text-white md:text-xl">
          {work.title}
        </h3>
        <p className="mt-2 text-sm text-[var(--fog)] md:text-base">
          {work.shortDescription}
        </p>
        {work.stack && (
          <div className="mt-4 flex flex-wrap gap-2">
            {work.stack.map((s) => (
              <span
                key={s}
                className="border border-[var(--line)] px-2 py-0.5 text-[10px] uppercase tracking-wider text-[var(--cyan)]"
              >
                {s}
              </span>
            ))}
          </div>
        )}
        <div className="mt-5 flex flex-wrap gap-3">
          <a
            href={work.projectLink}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => e.stopPropagation()}
            className="btn-cyber !px-4 !py-2 !text-[11px]"
          >
            Launch
          </a>
          {work.additionalLink && (
            <a
              href={work.additionalLink}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="btn-ghost-cyber !px-4 !py-2 !text-[11px]"
            >
              Extra Link
            </a>
          )}
        </div>
      </div>
    </motion.article>
  );
}

function ProjectPopup({
  project,
  onClose,
}: {
  project: Project;
  onClose: () => void;
}) {
  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "unset";
    };
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/80 p-4 backdrop-blur-md"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.92, opacity: 0, y: 24 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.92, opacity: 0, y: 24 }}
        className="hud-panel relative w-full max-w-2xl p-6 md:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute right-3 top-3 text-white/70 transition hover:text-[var(--cyan)]"
          aria-label="Close popup"
        >
          <X size={22} />
        </button>
        <div className="relative mb-5 h-48 overflow-hidden md:h-64">
          <Image
            src={project.imageUrl}
            alt={project.title}
            fill
            className="object-cover"
            sizes="672px"
          />
        </div>
        <p className="section-label mb-2">{project.tag}</p>
        <h3 className="font-display text-2xl font-semibold text-white">
          {project.title}
        </h3>
        <p className="mt-3 text-sm text-[var(--fog)] md:text-base">
          {project.longDescription}
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <a
            href={project.projectLink}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-cyber inline-flex items-center gap-2"
          >
            Open Project <ExternalLink size={14} />
          </a>
          {project.additionalLink && (
            <a
              href={project.additionalLink}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-ghost-cyber"
            >
              Secondary Link
            </a>
          )}
        </div>
      </motion.div>
    </motion.div>
  );
}

export function WorksSectionComponent() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  return (
    <section id="works" className="relative py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-6 md:px-10 lg:px-16">
        <motion.div
          className="mb-12 text-center"
          initial={{ opacity: 0, y: -16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <p className="section-label mb-3">Mission Log</p>
          <h2 className="font-display text-3xl font-bold text-white md:text-5xl">
            Featured <span className="text-gradient-cyber">Builds</span>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-[var(--fog)]">
            Web3 gaming arenas first — then the fintech products that taught me
            to ship at scale.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 gap-7 sm:grid-cols-2">
          {works.map((work, index) => (
            <motion.div
              key={work.id}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.45, delay: (index % 4) * 0.06 }}
            >
              <WorkCard work={work} onClick={() => setSelectedProject(work)} />
            </motion.div>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {selectedProject && (
          <ProjectPopup
            project={selectedProject}
            onClose={() => setSelectedProject(null)}
          />
        )}
      </AnimatePresence>
    </section>
  );
}

export default WorksSectionComponent;
