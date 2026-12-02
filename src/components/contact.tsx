"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Copy, Check } from "lucide-react";
import StretchHeading from "./stretch-heading";
import { EMAIL, services, socials } from "@/lib/content";

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>();

  useEffect(() => () => clearTimeout(timer.current), []);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      clearTimeout(timer.current);
      timer.current = setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${EMAIL}`;
    }
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="on-dark rounded-t-[40px] bg-cobalt pb-10 pt-20 text-white md:rounded-t-[64px] md:pt-28"
    >
      <div className="wrap">
        <StretchHeading id="contact-title" lines={["Let's build", "something"]} />

        <div className="mt-14 grid gap-14 md:mt-20 lg:grid-cols-[1fr_minmax(0,26rem)] lg:gap-20">
          <div>
            <p className="max-w-[32rem] text-lg leading-relaxed text-white/85">
              Hiring for a Flutter or full-stack role, or have an app, website or game in mind?
              Send me a few lines about it. I reply fast, with questions, a rough plan and an
              honest read on timelines.
            </p>

            <button
              type="button"
              onClick={copy}
              className="group mt-10 flex max-w-full items-center gap-4 text-left"
              aria-label={`Copy email address ${EMAIL}`}
            >
              <span
                className="font-display min-w-0 break-all text-[clamp(1.5rem,4.6vw,3.75rem)] leading-none underline decoration-white/40 decoration-2 underline-offset-[0.18em] transition-[text-decoration-color] group-hover:decoration-sun"
                style={{ fontVariationSettings: '"wdth" 90, "wght" 720' }}
              >
                {EMAIL}
              </span>
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-white text-cobalt transition-transform group-hover:rotate-[-8deg] group-active:scale-90">
                {copied ? <Check size={20} /> : <Copy size={20} />}
              </span>
            </button>
            <div className="mt-3 h-6" aria-live="polite">
              <AnimatePresence>
                {copied && (
                  <motion.p
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="text-white"
                  >
                    Copied to clipboard
                  </motion.p>
                )}
              </AnimatePresence>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={`mailto:${EMAIL}`}
                className="rounded-full bg-sun px-6 py-3 font-medium text-ink transition-transform hover:-translate-y-0.5"
              >
                Open in mail app
              </a>
              {socials.map((s) => (
                <a
                  key={s.href}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full border-2 border-white/60 px-6 py-3 font-medium transition-colors hover:bg-white hover:text-cobalt"
                >
                  {s.label}
                </a>
              ))}
            </div>
          </div>

          <div>
            <h3
              className="font-display text-xl"
              style={{ fontVariationSettings: '"wdth" 110, "wght" 750' }}
            >
              What I can help with
            </h3>
            <ul className="mt-5 divide-y divide-white/20 border-y border-white/20">
              {services.map((s) => (
                <li key={s} className="flex items-center gap-3 py-3.5">
                  <span className="h-2.5 w-2.5 shrink-0 rotate-45 bg-sun" aria-hidden="true" />
                  {s}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <footer className="mt-24 flex flex-col gap-2 border-t border-white/20 pt-6 text-sm text-white/85 sm:flex-row sm:justify-between">
          <p suppressHydrationWarning>&copy; {new Date().getFullYear()} Aakash S.</p>
          <p>Designed and built by me in Next.js and Framer Motion.</p>
        </footer>
      </div>
    </section>
  );
}
