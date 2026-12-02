"use client";

import { motion } from "framer-motion";
import {
  SiFlutter,
  SiNodedotjs,
  SiGo,
  SiTypescript,
  SiTailwindcss,
  SiFirebase,
  SiGit,
  SiMongodb,
  SiNextdotjs,
  SiTelegram,
  SiWeb3Dotjs,
  SiFigma,
} from "react-icons/si";

const tools = [
  { name: "Flutter", icon: <SiFlutter className="text-3xl text-[#54C5F8]" /> },
  { name: "Next.js", icon: <SiNextdotjs className="text-3xl text-white" /> },
  { name: "Telegram", icon: <SiTelegram className="text-3xl text-[#2AABEE]" /> },
  { name: "Web3", icon: <SiWeb3Dotjs className="text-3xl text-[var(--lime)]" /> },
  { name: "Node.js", icon: <SiNodedotjs className="text-3xl text-[#68A063]" /> },
  { name: "Go", icon: <SiGo className="text-3xl text-[#00ADD8]" /> },
  { name: "TypeScript", icon: <SiTypescript className="text-3xl text-[#3178C6]" /> },
  { name: "Tailwind", icon: <SiTailwindcss className="text-3xl text-teal-400" /> },
  { name: "Firebase", icon: <SiFirebase className="text-3xl text-amber-400" /> },
  { name: "MongoDB", icon: <SiMongodb className="text-3xl text-emerald-500" /> },
  { name: "Git", icon: <SiGit className="text-3xl text-orange-500" /> },
  { name: "Figma", icon: <SiFigma className="text-3xl text-pink-400" /> },
];

export function MyKitSectionComponent() {
  return (
    <section id="my-kit" className="relative py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-6 md:px-10 lg:px-16">
        <motion.div
          className="mb-12 text-center"
          initial={{ opacity: 0, y: -16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <p className="section-label mb-3">Loadout</p>
          <h2 className="font-display text-3xl font-bold text-white md:text-5xl">
            My <span className="text-gradient-cyber">Kit</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6 md:gap-5">
          {tools.map((tool, index) => (
            <motion.div
              key={tool.name}
              className="hud-panel flex flex-col items-center justify-center gap-3 p-5"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.04 }}
              whileHover={{ y: -4, borderColor: "rgba(0,232,255,0.45)" }}
            >
              {tool.icon}
              <h3 className="font-display text-[11px] uppercase tracking-wider text-white/90">
                {tool.name}
              </h3>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default MyKitSectionComponent;
