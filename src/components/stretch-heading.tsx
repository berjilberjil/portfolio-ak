"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";

/**
 * Section heading that widens on the variable width axis as it scrolls into
 * view. Each entry in `lines` renders on its own line and never wraps, so the
 * stretch can't reflow the text.
 */
export default function StretchHeading({
  lines,
  id,
  className = "",
}: {
  lines: string[];
  id?: string;
  className?: string;
}) {
  const ref = useRef<HTMLHeadingElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "start 35%"] });
  const settings = useTransform(scrollYProgress, (p) => {
    const w = 55 + p * 60;
    return `"wdth" ${w.toFixed(1)}, "wght" 820`;
  });

  return (
    <motion.h2
      ref={ref}
      id={id}
      className={`font-display text-[clamp(2.6rem,12vw,8.5rem)] leading-[0.86] ${className}`}
      style={{ fontVariationSettings: reduce ? '"wdth" 112, "wght" 820' : settings }}
    >
      {lines.map((line, i) => (
        <span key={line} className="block whitespace-nowrap">
          {i > 0 && " "}
          {line}
        </span>
      ))}
    </motion.h2>
  );
}
