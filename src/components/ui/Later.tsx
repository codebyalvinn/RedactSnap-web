"use client";

import { startTransition, useEffect, useState } from "react";

/** Mounts its children one step after the rest, so two heavy drawings never share a frame. */
export function Later({ children }: { children: React.ReactNode }) {
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const frame = requestAnimationFrame(() => startTransition(() => setReady(true)));
    return () => cancelAnimationFrame(frame);
  }, []);
  return ready && children;
}
