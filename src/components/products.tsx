"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "framer-motion";
import { Plus } from "lucide-react";
import StretchHeading from "./stretch-heading";
import Flagship from "./flagship";
import { categories, products, type Category } from "@/lib/content";

const usedCategories = Array.from(new Set(products.map((p) => p.category))) as Category[];

export default function Products() {
  const [open, setOpen] = useState<string | null>(null);
  const [hovered, setHovered] = useState<string | null>(null);
  const [finePointer, setFinePointer] = useState(false);
  const reduce = useReducedMotion();

  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 280, damping: 28, mass: 0.6 });
  const sy = useSpring(y, { stiffness: 280, damping: 28, mass: 0.6 });

  useEffect(() => {
    const mq = window.matchMedia("(hover: hover) and (pointer: fine)");
    const update = () => setFinePointer(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  const showPreview = finePointer && !reduce && hovered !== null && hovered !== open;

  return (
    <section id="work" aria-labelledby="work-title" className="py-24 md:py-32">
      <div className="wrap">
        <div className="grid gap-8 lg:grid-cols-[1fr_minmax(0,28rem)] lg:items-end">
          <StretchHeading id="work-title" lines={["Shipped", "products"]} />
          <div>
            <p className="text-lg leading-relaxed text-ink-soft">
              Most of my day job is fintech at Bulkpe: apps where a slow screen or a vague
              error costs someone real money. Plus a few web and edtech builds.
            </p>
            <ul className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-sm" aria-label="Colour key">
              {usedCategories.map((c) => (
                <li key={c} className="flex items-center gap-2">
                  <span
                    className="h-3 w-3 rounded-full"
                    style={{ background: categories[c].color }}
                    aria-hidden="true"
                  />
                  {categories[c].label}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <Flagship />

        <h3
          className="font-display mt-20 text-2xl md:mt-28 md:text-3xl"
          style={{ fontVariationSettings: '"wdth" 110, "wght" 760' }}
        >
          More apps I&apos;ve shipped
        </h3>
        <ul
          className="mt-6 border-b border-ink/15 md:mt-8"
          onPointerMove={(e) => {
            x.set(e.clientX);
            y.set(e.clientY);
          }}
          onPointerLeave={() => setHovered(null)}
        >
          {products.map((p) => {
            const isOpen = open === p.id;
            return (
              <li key={p.id} className="border-t border-ink/15">
                <h4>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`panel-${p.id}`}
                    onClick={() => setOpen(isOpen ? null : p.id)}
                    onPointerEnter={() => setHovered(p.id)}
                    className="group grid w-full grid-cols-[auto_1fr_auto] items-center gap-4 py-6 text-left md:gap-8 md:py-8"
                  >
                    <span
                      className="h-4 w-4 rounded-full md:h-5 md:w-5"
                      style={{ background: categories[p.category].color }}
                      aria-hidden="true"
                    />
                    <span className="min-w-0">
                      <span className="stretch-hover font-display block text-[clamp(1.9rem,5.5vw,4.5rem)] leading-[0.95]">
                        {p.title}
                      </span>
                      <span className="mt-2 block text-ink-soft md:text-lg">
                        {p.retired && (
                          <span className="mr-2 inline-block rounded-full border border-ink/30 px-2 py-0.5 align-[0.15em] text-xs font-medium text-ink">
                            Retired
                          </span>
                        )}
                        {p.summary}
                      </span>
                    </span>
                    <span
                      className={`grid h-11 w-11 place-items-center rounded-full border-2 border-ink transition-[transform,background-color,color] duration-300 group-hover:bg-ink group-hover:text-paper ${
                        isOpen ? "rotate-45 bg-ink text-paper" : ""
                      }`}
                      aria-hidden="true"
                    >
                      <Plus size={20} />
                    </span>
                  </button>
                </h4>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={`panel-${p.id}`}
                      key="panel"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.4, ease: [0.2, 0.8, 0.2, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="grid gap-6 pb-10 md:grid-cols-[minmax(0,1.1fr)_1fr] md:gap-12 md:pl-[3.25rem]">
                        <div className="relative aspect-[2/1] overflow-hidden rounded-[20px] bg-paper-2">
                          <Image
                            src={p.image}
                            alt={`${p.title} screenshot`}
                            fill
                            sizes="(max-width: 768px) 100vw, 640px"
                            className="object-cover"
                          />
                        </div>
                        <div>
                          <p className="text-lg leading-relaxed">{p.detail}</p>
                          <ul className="mt-5 flex flex-wrap gap-2" aria-label="Built with">
                            {p.stack.map((s) => (
                              <li key={s} className="rounded-full bg-paper-2 px-3 py-1 text-sm">
                                {s}
                              </li>
                            ))}
                          </ul>
                          {p.links.length > 0 && (
                          <div className="mt-8 flex flex-wrap gap-3">
                            {p.links.map((l, i) => (
                              <a
                                key={l.href}
                                href={l.href}
                                target="_blank"
                                rel="noopener noreferrer"
                                className={`rounded-full px-5 py-2.5 font-medium transition-transform hover:-translate-y-0.5 ${
                                  i === 0 ? "bg-cobalt text-white" : "border-2 border-ink"
                                }`}
                              >
                                {l.label}
                              </a>
                            ))}
                          </div>
                          )}
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </li>
            );
          })}
        </ul>
      </div>

      {/* Cursor-following preview, desktop only */}
      {finePointer && !reduce && (
        <motion.div
          aria-hidden="true"
          className="pointer-events-none fixed left-0 top-0 z-40"
          style={{ x: sx, y: sy }}
        >
          <motion.div
            className="relative -ml-36 -mt-[calc(180px+2rem)] h-[180px] w-[288px] overflow-hidden rounded-[18px] bg-paper-2 shadow-[0_24px_50px_-20px_rgba(21,23,61,0.5)]"
            initial={false}
            animate={{
              scale: showPreview ? 1 : 0.6,
              opacity: showPreview ? 1 : 0,
              rotate: showPreview ? -3 : 0,
            }}
            transition={{ type: "spring", stiffness: 320, damping: 24 }}
          >
            {products.map((p) => (
              <Image
                key={p.id}
                src={p.image}
                alt=""
                fill
                sizes="288px"
                className="object-cover transition-opacity duration-200"
                style={{ opacity: hovered === p.id ? 1 : 0 }}
              />
            ))}
          </motion.div>
        </motion.div>
      )}
    </section>
  );
}
