"use client";

import Image from "next/image";
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "framer-motion";
import { flagship } from "@/lib/content";

export default function Flagship() {
  const reduce = useReducedMotion();
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const sx = useSpring(px, { stiffness: 140, damping: 18 });
  const sy = useSpring(py, { stiffness: 140, damping: 18 });
  const rotateY = useTransform(sx, [-0.5, 0.5], [-9, 9]);
  const rotateX = useTransform(sy, [-0.5, 0.5], [7, -7]);
  const shiftX = useTransform(sx, [-0.5, 0.5], [-14, 14]);

  return (
    <article
      aria-labelledby="flagship-title"
      className="relative mt-14 overflow-hidden rounded-[32px] bg-white px-5 py-10 shadow-[0_40px_80px_-50px_rgba(21,23,61,0.45)] md:mt-20 md:rounded-[44px] md:px-12 md:py-14"
      onPointerMove={(e) => {
        if (reduce || e.pointerType !== "mouse") return;
        const r = e.currentTarget.getBoundingClientRect();
        px.set((e.clientX - r.left) / r.width - 0.5);
        py.set((e.clientY - r.top) / r.height - 0.5);
      }}
      onPointerLeave={() => {
        px.set(0);
        py.set(0);
      }}
    >
      <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] lg:gap-14">
        <div>
          <p className="flex items-center gap-2 text-sm font-medium">
            <span className="h-3 w-3 rounded-full bg-mint" aria-hidden="true" />
            Flagship product
          </p>
          <h3
            id="flagship-title"
            className="font-display mt-3 text-[clamp(3.25rem,9vw,7rem)] leading-[0.85]"
            style={{ fontVariationSettings: '"wdth" 125, "wght" 850' }}
          >
            {flagship.title}
          </h3>
          <p className="mt-6 max-w-[34rem] text-lg leading-relaxed text-ink-soft">{flagship.pitch}</p>

          <ul className="mt-6 space-y-2.5">
            {flagship.features.map((f) => (
              <li key={f} className="flex items-start gap-3">
                <span className="mt-[0.55em] h-2 w-2 shrink-0 rounded-full bg-mint" aria-hidden="true" />
                {f}
              </li>
            ))}
          </ul>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={flagship.app}
              target="_blank"
              rel="noopener noreferrer"
              className="relative rounded-full bg-mint px-6 py-3 font-medium text-ink transition-transform hover:-translate-y-0.5"
            >
              <span
                className="animate-blink absolute -right-1 -top-1 h-3 w-3 rounded-full border-2 border-white bg-tomato"
                aria-hidden="true"
              />
              Open Bulkpe
            </a>
            <a
              href="#proof"
              className="rounded-full border-2 border-ink px-6 py-3 font-medium transition-colors hover:bg-ink hover:text-paper"
            >
              Watch the demos
            </a>
          </div>
        </div>

        <div className="relative [perspective:1200px]">
          <div
            className="absolute inset-[8%] rounded-full bg-mint/25 blur-3xl"
            aria-hidden="true"
          />
          <motion.div
            className="relative aspect-[5/3.2]"
            style={reduce ? undefined : { rotateX, rotateY, x: shiftX }}
          >
            <Image
              src={flagship.image}
              alt="Bulkpe dashboard on a laptop next to the Bulkpe mobile app"
              fill
              sizes="(max-width: 1024px) 100vw, 680px"
              className="object-contain drop-shadow-[0_30px_40px_rgba(21,23,61,0.25)]"
            />
          </motion.div>
        </div>
      </div>
    </article>
  );
}
