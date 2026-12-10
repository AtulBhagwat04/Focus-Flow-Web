"use client";

import { useEffect } from "react";

/**
 * Mounts a single IntersectionObserver for every `[data-reveal]` element on the
 * page. Sections opt in with `data-reveal` (and an optional
 * `--reveal-delay` custom property) instead of wrapping content in extra
 * elements, so list and table semantics stay intact.
 *
 * The hidden starting state only applies when the `js` class is present on
 * <html> (see the inline bootstrap in the root layout), so content stays
 * visible if scripting is unavailable.
 */
export function ScrollReveal() {
  useEffect(() => {
    const nodes = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));

    const revealAll = () => {
      for (const node of nodes) node.setAttribute("data-revealed", "true");
    };

    if (
      typeof IntersectionObserver === "undefined" ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      revealAll();
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.setAttribute("data-revealed", "true");
          observer.unobserve(entry.target);
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.12 },
    );

    for (const node of nodes) {
      node.dataset.revealed = "false";
      observer.observe(node);
    }

    return () => observer.disconnect();
  }, []);

  return null;
}
