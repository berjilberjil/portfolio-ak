"use client";

import { useEffect } from "react";

/**
 * Scrolls to in-page sections without writing "#section" into the URL.
 * Also clears a hash the page was opened with, after jumping to it.
 */
export default function HashLinks() {
  useEffect(() => {
    const clean = () => {
      if (window.location.hash) {
        history.replaceState(history.state, "", window.location.pathname + window.location.search);
      }
    };

    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const link = (e.target as Element).closest<HTMLAnchorElement>('a[href^="#"]');
      if (!link) return;
      const id = link.getAttribute("href")!.slice(1);
      const target = id ? document.getElementById(id) : null;
      if (!target) return;

      e.preventDefault();
      const smooth = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (id === "top") window.scrollTo({ top: 0, behavior: smooth ? "smooth" : "auto" });
      else target.scrollIntoView({ behavior: smooth ? "smooth" : "auto", block: "start" });

      // Move keyboard focus to the section, as a normal anchor jump would.
      if (!target.hasAttribute("tabindex")) target.setAttribute("tabindex", "-1");
      target.focus({ preventScroll: true });
      clean();
    };

    // Next.js writes its own history entry right after hydration, so wait a beat.
    const initial = window.setTimeout(clean, 600);
    document.addEventListener("click", onClick);
    return () => {
      window.clearTimeout(initial);
      document.removeEventListener("click", onClick);
    };
  }, []);

  return null;
}
