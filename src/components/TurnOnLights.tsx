"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";

interface TurnOnLightsProps {
  onComplete: () => void;
  onRevealStart: () => void;
}

/**
 * Stage 2 — Magical star reveal sequence.
 * Stars gradually appear, then auto-transitions to Stage 3.
 */
export default function TurnOnLights({ onComplete, onRevealStart }: TurnOnLightsProps) {
  const [isRevealing, setIsRevealing] = useState(false);
  const [showButton, setShowButton] = useState(true);

  useEffect(() => {
    if (!isRevealing) return;
    const timer = setTimeout(onComplete, 6200);
    return () => clearTimeout(timer);
  }, [isRevealing, onComplete]);

  const handleClick = () => {
    setShowButton(false);
    setIsRevealing(true);
    onRevealStart();
  };

  return (
    <div className="relative z-10 flex flex-col items-center justify-center px-6 text-center">
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="mb-10 max-w-lg font-[family-name:var(--font-elegant)] text-3xl font-light tracking-wide text-shadow-warm md:text-5xl"
      >
        Let&apos;s brighten up the screen
      </motion.h2>

      {showButton && (
        <motion.button
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          whileHover={{ scale: 1.05, y: -2 }}
          whileTap={{ scale: 0.97 }}
          onClick={handleClick}
          className="rounded-full bg-gradient-to-r from-amber-300/20 to-amber-400/10 px-10 py-4 font-[family-name:var(--font-elegant)] text-xl tracking-wider text-amber-100 ring-1 ring-amber-300/30 transition-shadow hover:shadow-[0_0_40px_rgba(245,200,66,0.2)]"
        >
          Turn on the lights
        </motion.button>
      )}

      {isRevealing && (
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.6 }}
          transition={{ delay: 2 }}
          className="mt-8 font-[family-name:var(--font-elegant)] text-lg text-amber-100/50 italic"
        >
          ✨
        </motion.p>
      )}
    </div>
  );
}
