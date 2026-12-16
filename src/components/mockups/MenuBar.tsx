"use client";

import { MenuBarIcon } from "@/components/ui/MenuBarIcon";
import { AnimatePresence, m, type MotionValue } from "motion/react";
import { useEffect, useId, useRef, useState } from "react";
import { SFIcon } from "@/components/ui/SFIcon";
import { duration, spring } from "@/lib/motion";
import { product } from "@/lib/site";

const row = "flex w-full items-center justify-between gap-6 rounded-control px-3 py-1 text-left";

type MenuBarProps = {
  onRedact: () => void;
  /** Pulse of the status icon, driven by a scene. */
  iconScale?: MotionValue<number>;
};

/** Fake macOS menu bar with the RedactSnap status item and its menu (BLUEPRINT §3). */
export function MenuBar({ onRedact, iconScale }: MenuBarProps) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const menuId = useId();

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      triggerRef.current?.focus();
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    <div className="relative z-10 flex h-8 items-center justify-between px-3 text-caption text-ink">
      {/* Glass on its own layer: a backdrop-filter ancestor would stop the menu from blurring. */}
      <div aria-hidden className="glass-thin absolute inset-0 -z-10 rounded-t-window" />
      <div aria-hidden className="flex items-center gap-4">
        <span className="font-semibold">Finder</span>
        <span className="hidden sm:inline">File</span>
        <span className="hidden sm:inline">Edit</span>
        <span className="hidden sm:inline">View</span>
      </div>
      <div className="flex items-center gap-3">
        <div
          ref={rootRef}
          className="relative"
          onBlur={(event) => {
            if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) setOpen(false);
          }}
        >
          <button
            ref={triggerRef}
            type="button"
            aria-expanded={open}
            aria-controls={menuId}
            aria-label={`${product.name} menu`}
            onClick={() => setOpen((value) => !value)}
            className={`flex h-6 w-8 cursor-pointer items-center justify-center rounded-control ${open ? "bg-hairline-strong" : "hover:bg-hairline"}`}
          >
            <m.span className="flex" style={{ scale: iconScale }}>
              <MenuBarIcon />
            </m.span>
          </button>
          <AnimatePresence>
            {open && (
              <m.div
                id={menuId}
                initial={{ opacity: 0, y: -6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, transition: { duration: duration.hud } }}
                transition={spring.panel}
                className="glass absolute right-0 top-7 w-60 rounded-hud p-1.5 text-callout"
              >
                <ul>
                  <li>
                    <button
                      type="button"
                      className={`${row} cursor-pointer hover:bg-accent hover:text-white`}
                      onClick={() => {
                        onRedact();
                        setOpen(false);
                        triggerRef.current?.focus();
                      }}
                    >
                      <span>Redact Area</span>
                      <span>{product.shortcut}</span>
                    </button>
                  </li>
                  <li className={row}>
                    <span>Open Recall HUD</span>
                    <span className="text-ink-2">{product.recallShortcut}</span>
                  </li>
                  <li aria-hidden className="mx-3 my-1 h-px bg-hairline-strong" />
                  <li className={`${row} text-ink-2`}>
                    Trial: {product.trialRedactions} of {product.trialRedactions} left
                  </li>
                  <li className={row}>Enter License Key…</li>
                  <li aria-hidden className="mx-3 my-1 h-px bg-hairline-strong" />
                  <li className={row}>About {product.name}</li>
                  <li className={row}>
                    <span>Quit</span>
                    <span className="text-ink-2">⌘Q</span>
                  </li>
                </ul>
              </m.div>
            )}
          </AnimatePresence>
        </div>
        <span aria-hidden className="flex items-center gap-3">
          <SFIcon name="wifi" />
          <SFIcon name="magnifyingglass" />
          <span>Tue 9:41</span>
        </span>
      </div>
    </div>
  );
}
