"use client";

import { motion, AnimatePresence } from "framer-motion";
import type { ReactNode } from "react";

export type NavigationDirection = "forward" | "backward";

interface StageTransitionProps {
  stageKey: string;
  children: ReactNode;
  zoom?: boolean;
  direction?: NavigationDirection;
  className?: string;
}

/**
 * Cinematic stage transitions with direction-aware enter/exit.
 */
export default function StageTransition({
  stageKey,
  children,
  zoom = false,
  direction = "forward",
  className = "",
}: StageTransitionProps) {
  const isForward = direction === "forward";

  const enterScale = isForward ? (zoom ? 1.05 : 1) : zoom ? 0.95 : 0.97;
  const exitScale = isForward ? (zoom ? 0.97 : 1) : zoom ? 1.05 : 1.02;

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={stageKey}
        initial={{ opacity: 0, scale: enterScale, filter: "blur(8px)" }}
        animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
        exit={{ opacity: 0, scale: exitScale, filter: "blur(6px)" }}
        transition={{
          duration: 0.9,
          ease: [0.22, 1, 0.36, 1],
        }}
        className={`absolute inset-0 flex items-center justify-center ${className}`}
      >
        {children}
      </motion.div>
    </AnimatePresence>
  );
}
