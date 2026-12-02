"use client";

import { motion } from "framer-motion";

export function HeroSectionComponent() {
  const scrollToContact = () => {
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  };
  const scrollToWorks = () => {
    document.getElementById("works")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-end overflow-hidden pb-20 pt-28 md:items-center md:pb-0"
    >
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 80% 55% at 70% 35%, rgba(0,232,255,0.12), transparent 55%), radial-gradient(ellipse 50% 40% at 15% 80%, rgba(200,255,61,0.08), transparent 50%)",
        }}
      />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 md:px-10 lg:px-16">
        <motion.p
          className="section-label mb-5"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          Level 01 // Player Select
        </motion.p>

        <motion.h1
          className="font-display text-5xl font-extrabold leading-[0.95] tracking-tight text-white sm:text-6xl md:text-8xl lg:text-[7.5rem]"
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.08 }}
        >
          <span className="block text-gradient-cyber">AAKASH</span>
          <span className="mt-1 block text-white/90">S</span>
        </motion.h1>

        <motion.p
          className="mt-6 max-w-xl text-lg text-[var(--fog)] md:text-xl"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.22 }}
        >
          Flutter engineer crafting Web3 Telegram mini-games, TON wallets, and
          production fintech apps — built for speed, stakes, and scale.
        </motion.p>

        <motion.div
          className="mt-10 flex flex-wrap gap-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.35 }}
        >
          <button className="btn-cyber" onClick={scrollToContact}>
            Start Mission
          </button>
          <button className="btn-ghost-cyber" onClick={scrollToWorks}>
            View Arsenal
          </button>
        </motion.div>

        <motion.div
          className="mt-14 flex flex-wrap gap-8 border-t border-[var(--line)] pt-6 text-xs uppercase tracking-[0.25em] text-[var(--fog)]"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.55 }}
        >
          <span>
            <span className="text-[var(--lime)]">●</span> TokenXGames
          </span>
          <span>
            <span className="text-[var(--cyan)]">●</span> TON + Flutter
          </span>
          <span>
            <span className="text-[var(--coral)]">●</span> Fintech Builds
          </span>
        </motion.div>
      </div>

      <div className="pointer-events-none absolute right-[-8%] top-[18%] hidden h-[70vh] w-[48vw] lg:block">
        <div className="absolute inset-0 animate-float-orb rounded-[40%] border border-[var(--line)] bg-gradient-to-br from-cyan-400/10 via-transparent to-lime-400/10" />
        <div className="absolute left-1/2 top-1/2 h-40 w-40 -translate-x-1/2 -translate-y-1/2 rounded-full border border-[var(--cyan)]/40 animate-pulse-ring" />
        <div
          className="absolute left-1/2 top-1/2 h-56 w-56 -translate-x-1/2 -translate-y-1/2 rounded-full border border-[var(--lime)]/25 animate-pulse-ring"
          style={{ animationDelay: "0.9s" }}
        />
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 font-display text-sm tracking-[0.4em] text-[var(--cyan)]">
          WEB3D
        </div>
      </div>
    </section>
  );
}

export default HeroSectionComponent;
