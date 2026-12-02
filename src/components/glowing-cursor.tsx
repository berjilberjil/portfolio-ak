"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

type MousePosition = { x: number; y: number };

export function GlowingCursorComponent() {
  const [mousePosition, setMousePosition] = useState<MousePosition>({
    x: 0,
    y: 0,
  });
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const isTouch = window.matchMedia("(pointer: coarse)").matches;
    if (isTouch) return;

    const updateMousePosition = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
      setVisible(true);
    };
    const hide = () => setVisible(false);

    window.addEventListener("mousemove", updateMousePosition);
    window.addEventListener("mouseleave", hide);
    return () => {
      window.removeEventListener("mousemove", updateMousePosition);
      window.removeEventListener("mouseleave", hide);
    };
  }, []);

  if (!visible) return null;

  return (
    <>
      <motion.div
        className="pointer-events-none fixed z-[70] hidden h-3 w-3 rounded-full bg-[var(--cyan)] mix-blend-screen md:block"
        animate={{ x: mousePosition.x - 6, y: mousePosition.y - 6 }}
        transition={{ type: "spring", stiffness: 700, damping: 35 }}
      />
      <motion.div
        className="pointer-events-none fixed z-[69] hidden h-10 w-10 rounded-full border border-[var(--cyan)]/50 md:block"
        animate={{ x: mousePosition.x - 20, y: mousePosition.y - 20 }}
        transition={{ type: "spring", stiffness: 180, damping: 22 }}
      />
    </>
  );
}

export default GlowingCursorComponent;
