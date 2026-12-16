"use client";

import { useEffect } from "react";

/** Elements that fade and rise in when they first enter the viewport. */
const targets = [
  "main > section:not(.scene, #speed) :is(h2, h2 + p, li, details, .reveal-me)",
  ".reveal-word",
].join(", ");

/**
 * Adds a soft fade-up to the page's blocks. Without JavaScript, or with reduced motion, nothing is
 * hidden. Anything already on screen at load is left alone, and every element drops its classes
 * once its transition ends, so no transform lingers. Positions come from the observer’s first report,
 * which costs no extra layout.
 */
export function RevealOnScroll() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const nodes = [...document.querySelectorAll<HTMLElement>(targets)].filter((el) => !el.closest("[data-no-reveal]"));
    const siblingIndex = new Map<Element, number>();
    const seen = new WeakSet<Element>();
    const hide = (el: HTMLElement) => {
      const parent = el.parentElement;
      if (parent) {
        const n = siblingIndex.get(parent) ?? 0;
        siblingIndex.set(parent, n + 1);
        el.style.setProperty("--reveal-delay", el.classList.contains("reveal-word") ? `${n * 30}ms` : `${Math.min(n, 5) * 70}ms`);
      }
      el.classList.add("reveal-hidden");
    };
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const el = entry.target as HTMLElement;
          if (!seen.has(el)) {
            seen.add(el);
            // Below the screen: hide it until it arrives. On screen or already passed: leave it.
            if (!entry.isIntersecting && entry.boundingClientRect.top > 0) hide(el);
            else observer.unobserve(el);
            continue;
          }
          if (!entry.isIntersecting) continue;
          observer.unobserve(el);
          el.classList.add("reveal-in");
          const done = (e: TransitionEvent) => {
            if (e.target !== el) return;
            el.removeEventListener("transitionend", done);
            el.classList.remove("reveal-hidden", "reveal-in");
            el.style.removeProperty("--reveal-delay");
          };
          el.addEventListener("transitionend", done);
        }
      },
      { rootMargin: "0px 0px -8% 0px" },
    );
    nodes.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return null;
}
