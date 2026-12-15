"use client";

import { motion } from "motion/react";
import { duration, spring } from "@/lib/motion";

/** Proves glass utility + Motion + client boundary work under static export. Delete in M1. */
export function ScaffoldCheck({ children }: { children: React.ReactNode }) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ ...spring.panel, opacity: { duration: duration.hud } }}
      className="glass relative w-full max-w-md rounded-hud p-8"
    >
      {children}
    </motion.section>
  );
}
