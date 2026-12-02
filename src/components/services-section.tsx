"use client";

import { motion } from "framer-motion";

const services = [
  {
    title: "Web3 Mini-Apps",
    description:
      "Telegram Mini Apps with TON Connect, wallets, coin economies, and viral game loops ready for BotFather distribution.",
  },
  {
    title: "Flutter Game UIs",
    description:
      "Flame / CustomPainter arenas, HUDs, matchmaking lobbies, audio, and polished multiplayer flows that feel native on web.",
  },
  {
    title: "Custom Mobile Apps",
    description:
      "Production Flutter apps for fintech, edtech, and consumer products — designed for App Store and Play Store launch.",
  },
  {
    title: "Realtime Backends",
    description:
      "WebSocket events, auth bridges, gameplay result APIs, and wallet transaction surfaces wired cleanly to your app.",
  },
  {
    title: "Product Web Sites",
    description:
      "Next.js marketing and discovery experiences — trailers, game pages, and CTAs that convert curious visitors into players.",
  },
  {
    title: "Consultation",
    description:
      "Architecture and UX advice for Flutter + Web3 products — what to ship first, how to monetize, how to stay maintainable.",
  },
];

export function ServicesSectionComponent() {
  return (
    <section id="services" className="relative py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-6 md:px-10 lg:px-16">
        <motion.div
          className="mb-12 text-center"
          initial={{ opacity: 0, y: -16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <p className="section-label mb-3">Quest Board</p>
          <h2 className="font-display text-3xl font-bold md:text-5xl">
            My <span className="text-gradient-cyber">Services</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              className="hud-panel group p-6 transition-colors hover:border-[var(--cyan)]/40"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: 0.06 * index }}
              whileHover={{ y: -4 }}
            >
              <div className="mb-3 font-display text-[10px] text-[var(--cyan)]">
                0{index + 1}
              </div>
              <h3 className="font-display text-lg font-semibold text-white">
                {service.title}
              </h3>
              <p className="mt-3 text-sm text-[var(--fog)]">{service.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default ServicesSectionComponent;
