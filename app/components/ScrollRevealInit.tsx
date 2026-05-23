"use client";

import { useEffect } from "react";

/**
 * Global scroll-reveal driver. Mounted once at the root.
 *
 * Walks every `[data-reveal=""]` element currently in the document (and any
 * added later via mutations) and observes it with a single shared
 * IntersectionObserver. When an element enters the viewport, its
 * `data-reveal` attribute is flipped to "in" — the CSS in `globals.css`
 * handles the actual fade + translate.
 *
 * One observer for the whole page keeps allocations low even with dozens of
 * reveal targets. `prefers-reduced-motion` is handled in CSS, so we don't
 * branch here.
 */
export default function ScrollRevealInit() {
  useEffect(() => {
    // Anything matching `[data-reveal=""]` is a fresh target; `="in"` means
    // it's already revealed and should be ignored on re-runs.
    const SELECTOR = '[data-reveal=""]';

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            (entry.target as HTMLElement).dataset.reveal = "in";
            io.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );

    // Initial sweep — pick up everything in the SSR'd HTML.
    document.querySelectorAll<HTMLElement>(SELECTOR).forEach((el) => io.observe(el));

    // Catch elements added later (client-rendered sections, filtered grids).
    const mo = new MutationObserver((records) => {
      for (const r of records) {
        r.addedNodes.forEach((node) => {
          if (!(node instanceof HTMLElement)) return;
          if (node.matches(SELECTOR)) io.observe(node);
          node.querySelectorAll<HTMLElement>(SELECTOR).forEach((el) =>
            io.observe(el)
          );
        });
      }
    });
    mo.observe(document.body, { childList: true, subtree: true });

    return () => {
      io.disconnect();
      mo.disconnect();
    };
  }, []);

  return null;
}
