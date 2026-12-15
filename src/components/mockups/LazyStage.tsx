"use client";

import { useEffect, useRef, useState } from "react";
import { DemoStage } from "@/components/mockups/DemoStage";

/**
 * Mounts the fake screen when it comes near the viewport, to keep hydration cheap. It uses a plain
 * IntersectionObserver (Motion's useInView never fired under React Strict Mode in dev), plus a
 * timeout so the stage can never stay blank. The box reserves the same 4:3 space meanwhile.
 */
export function LazyStage(props: React.ComponentProps<typeof DemoStage>) {
  const ref = useRef<HTMLDivElement>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const show = () => setMounted(true);
    const observer = new IntersectionObserver(([entry]) => entry.isIntersecting && show(), { rootMargin: "600px 0px" });
    observer.observe(node);
    const fallback = window.setTimeout(show, 3000);
    return () => {
      observer.disconnect();
      window.clearTimeout(fallback);
    };
  }, []);

  return (
    <div ref={ref} className="aspect-[4/3] max-[359px]:aspect-[6/5] w-full">
      {mounted && <DemoStage {...props} />}
    </div>
  );
}
