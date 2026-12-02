"use client";

import { motion } from "framer-motion";

const buttons = [
  { name: "Services", href: "#services" },
  { name: "Kit", href: "#my-kit" },
  { name: "Contact", href: "#contact" },
];

export function StickyButtonsComponent() {
  return (
    <div className="fixed bottom-6 right-4 z-40 hidden flex-col gap-2 sm:flex md:right-8">
      {buttons.map((button) => (
        <motion.a
          key={button.name}
          href={button.href}
          className="hud-panel px-4 py-2 font-display text-[10px] uppercase tracking-widest text-[var(--cyan)]"
          whileHover={{ x: -4, backgroundColor: "rgba(0,232,255,0.12)" }}
        >
          {button.name}
        </motion.a>
      ))}
    </div>
  );
}

export default StickyButtonsComponent;
