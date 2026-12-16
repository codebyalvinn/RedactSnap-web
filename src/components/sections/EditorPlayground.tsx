"use client";

import { LazyScene } from "@/components/ui/LazyScene";

const load = () => import("@/components/sections/EditorSandbox").then((mod) => mod.EditorSandbox);
const noProps = {};

/** Loads the sandbox on approach into a box of its exact size. */
export function EditorPlayground() {
  return <LazyScene load={load} sceneProps={noProps} className="needs-js h-[34rem] md:h-[30rem]" />;
}
