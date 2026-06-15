"use client";

import { motion } from "framer-motion";

interface BackButtonProps {
  onBack: () => void;
}

/** Consistent back navigation — top-left, unobtrusive */
export default function BackButton({ onBack }: BackButtonProps) {
  return (
    <motion.button
      initial={{ opacity: 0, x: -12 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -8 }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      onClick={onBack}
      className="fixed top-5 left-5 z-40 flex items-center gap-1.5 rounded-full bg-black/30 px-4 py-2 font-[family-name:var(--font-elegant)] text-sm tracking-wide text-amber-100/70 ring-1 ring-amber-200/15 backdrop-blur-sm transition-colors hover:bg-black/40 hover:text-amber-50 hover:ring-amber-200/30 hover:shadow-[0_0_20px_rgba(245,200,66,0.1)]"
      aria-label="Go back to previous stage"
    >
      <span aria-hidden>←</span>
      <span>Back</span>
    </motion.button>
  );
}
