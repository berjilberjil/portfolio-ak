"use client";

import { motion } from "framer-motion";

const aboutBlocks = [
  {
    title: "Experience",
    content:
      "Flutter freelancer shipping Web3 Telegram mini-games (TokenXGames) and high-traffic fintech products. From Flame arenas and TON wallets to BBPS payouts — I own the full mobile/web loop.",
  },
  {
    title: "Expertise",
    content:
      "Flutter Web + Flame game loops, GetX architecture, TON Connect, WebSockets, Next.js surfaces, and production payment flows. Comfortable from HUD polish to backend wiring.",
  },
  {
    title: "Philosophy",
    content:
      "Games should feel unfairly fun; finance should feel invisible. I chase that overlap — responsive controls, clear stakes, and interfaces people trust under pressure.",
  },
  {
    title: "Goal",
    content:
      "Keep building category-defining mini-apps on Telegram/TON while helping teams ship Flutter products that look premium and run hard.",
  },
];

export function AboutSectionComponent() {
  return (
    <section id="about" className="relative py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-6 md:px-10 lg:px-16">
        <motion.div
          className="mb-12 text-center"
          initial={{ opacity: 0, y: -16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <p className="section-label mb-3">Player Bio</p>
          <h2 className="font-display text-3xl font-bold md:text-5xl">
            About <span className="text-gradient-cyber">Me</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {aboutBlocks.map((block, index) => (
            <motion.div
              key={block.title}
              className="hud-panel p-6 md:p-7"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: 0.08 * index }}
            >
              <h3 className="font-display text-sm uppercase tracking-[0.2em] text-[var(--lime)]">
                {block.title}
              </h3>
              <p className="mt-3 text-[var(--fog)]">{block.content}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default AboutSectionComponent;
