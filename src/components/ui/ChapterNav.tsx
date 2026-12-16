"use client";

import { useEffect, useState } from "react";
import { chapters } from "@/lib/chapters";

/** Dots on the right edge of wide screens. Real links, so anchors and the keyboard work as usual. */
export function ChapterNav() {
  const [current, setCurrent] = useState<string>(chapters[0].id);

  useEffect(() => {
    // A zero-height line across the middle of the screen: whichever section crosses it is current.
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((entry) => entry.isIntersecting && setCurrent(entry.target.id)),
      { rootMargin: "-50% 0px -50% 0px" },
    );
    for (const { id } of chapters) {
      const node = document.getElementById(id);
      if (node) observer.observe(node);
    }
    return () => observer.disconnect();
  }, []);

  return (
    <nav aria-label="Chapters" className="fixed top-1/2 right-4 z-40 hidden -translate-y-1/2 xl:block">
      <ul>
        {chapters.map(({ id, label }) => (
          <li key={id}>
            <a href={`#${id}`} aria-current={id === current ? "true" : undefined} className="group flex h-7 items-center justify-end gap-2 px-2">
              <span className="rounded-pill bg-ink px-2 py-0.5 text-caption font-semibold text-white opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
                {label}
              </span>
              <span
                aria-hidden
                className={`size-2 rounded-full transition-transform ${id === current ? "scale-150 bg-accent" : "bg-ink-3 group-hover:scale-125"}`}
              />
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
