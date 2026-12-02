"use client";

import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";

const navItems = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Works", href: "#works" },
  { name: "Contact", href: "#contact" },
];

export function NavbarComponent() {
  const [activeSection, setActiveSection] = useState("");

  useEffect(() => {
    const handleScroll = () => {
      const sections = navItems.map((item) => item.href.slice(1));
      const currentSection = sections.find((section) => {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          return rect.top <= 100 && rect.bottom >= 100;
        }
        return false;
      });
      if (currentSection) setActiveSection(currentSection);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    e.preventDefault();
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <nav className="fixed left-1/2 top-5 z-50 w-[min(94vw,640px)] -translate-x-1/2">
      <div className="hud-panel flex items-center justify-between gap-2 px-3 py-2.5 md:px-5">
        <span className="font-display hidden text-[10px] uppercase tracking-[0.3em] text-[var(--cyan)] sm:inline">
          AK // PORT
        </span>
        <ul className="mx-auto flex items-center gap-1 sm:gap-2">
          {navItems.map((item) => {
            const active = activeSection === item.href.slice(1);
            return (
              <li key={item.name}>
                <motion.a
                  href={item.href}
                  onClick={(e) => handleClick(e, item.href)}
                  className={`block px-3 py-1.5 font-display text-[11px] uppercase tracking-wider transition-colors md:text-xs ${
                    active
                      ? "bg-[var(--cyan)]/15 text-[var(--cyan)]"
                      : "text-white/70 hover:text-white"
                  }`}
                  whileTap={{ scale: 0.96 }}
                >
                  {item.name}
                </motion.a>
              </li>
            );
          })}
        </ul>
      </div>
    </nav>
  );
}

export default NavbarComponent;
