"use client";

import { useEffect, useState } from "react";
import { EMAIL } from "@/lib/content";

const links = [
  { id: "games", label: "Games" },
  { id: "work", label: "Products" },
  { id: "about", label: "About" },
  { id: "contact", label: "Contact" },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id);
        }
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    const top = document.getElementById("top");
    if (top) observer.observe(top);
    links.forEach((l) => {
      const el = document.getElementById(l.id);
      if (el) observer.observe(el);
    });

    return () => {
      window.removeEventListener("scroll", onScroll);
      observer.disconnect();
    };
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow] duration-300 ${
        scrolled
          ? "bg-paper/85 shadow-[0_1px_0_rgba(21,23,61,0.08)] backdrop-blur-md"
          : "bg-transparent"
      }`}
    >
      <div className="wrap flex h-16 items-center justify-between gap-2 sm:gap-4">
        <a
          href="#top"
          className="font-display whitespace-nowrap text-base text-ink sm:text-lg"
          style={{ fontVariationSettings: '"wdth" 130, "wght" 850' }}
        >
          Aakash S.
        </a>

        <nav aria-label="Sections">
          <ul className="flex items-center gap-0.5 text-sm sm:gap-2">
            {links.map((l) => {
              const isActive = active === l.id;
              return (
                <li key={l.id} className={l.id === "about" ? "hidden sm:block" : ""}>
                  <a
                    href={`#${l.id}`}
                    aria-current={isActive ? "true" : undefined}
                    className={`relative block rounded-full px-2.5 py-1.5 sm:px-3 transition-colors ${
                      isActive ? "bg-ink text-paper" : "text-ink-soft hover:text-ink"
                    }`}
                  >
                    {l.label}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        <a
          href={`mailto:${EMAIL}`}
          className="hidden rounded-full bg-cobalt px-4 py-2 text-sm font-medium text-white transition-transform hover:-translate-y-0.5 md:inline-block"
        >
          Email me
        </a>
      </div>
    </header>
  );
}
