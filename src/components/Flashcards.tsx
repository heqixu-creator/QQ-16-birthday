"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useCallback } from "react";
import { FLASHCARD_WISHES, FLASHCARD_COUNT } from "@/data/flashcards";
import type { FlashcardWish } from "@/types";

interface FlashcardsProps {
  flipped: Set<number>;
  onFlip: (id: number) => void;
  showCelebration: boolean;
  onComplete: () => void;
}

interface FlipCardProps {
  wish: FlashcardWish;
  isFlipped: boolean;
  onFlip: (id: number) => void;
  index: number;
}

const faceStyle = {
  backfaceVisibility: "hidden" as const,
  WebkitBackfaceVisibility: "hidden" as const,
};

function FlipCard({ wish, isFlipped, onFlip, index }: FlipCardProps) {
  return (
    <div className="relative w-full" style={{ perspective: 1400 }}>
      <div
        className="invisible rounded-xl px-6 py-8 md:px-8 md:py-10"
        aria-hidden
      >
        <p className="text-center font-[family-name:var(--font-handwriting)] text-lg leading-relaxed whitespace-pre-line md:text-xl md:leading-relaxed">
          {wish.text}
        </p>
      </div>

      <motion.button
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.15 + index * 0.12, duration: 0.6 }}
        onClick={() => !isFlipped && onFlip(wish.id)}
        className="absolute inset-0 cursor-pointer focus:outline-none"
        style={{ transformStyle: "preserve-3d" }}
        aria-label={`Birthday wish ${index + 1}`}
      >
        <motion.div
          className="relative h-full w-full"
          animate={{ rotateY: isFlipped ? 180 : 0 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          style={{ transformStyle: "preserve-3d", height: "100%" }}
        >
          <div
            className="paper-texture absolute inset-0 flex flex-col items-center justify-center rounded-xl px-8 py-12 shadow-xl ring-1 ring-amber-200/20"
            style={{
              ...faceStyle,
              boxShadow: "0 12px 40px rgba(0,0,0,0.25)",
            }}
          >
            <div className="mb-4 h-px w-12 bg-amber-300/40" />
            <p className="font-[family-name:var(--font-elegant)] text-2xl tracking-wide text-stone-600 md:text-3xl">
              Click to reveal
            </p>
            <div className="mt-4 h-px w-12 bg-amber-300/40" />
            <motion.div
              className="mt-6 text-amber-400/50"
              animate={{ y: [0, -4, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              ✦
            </motion.div>
          </div>

          <div
            className="absolute inset-0 flex flex-col items-center justify-center rounded-xl bg-gradient-to-br from-amber-50 to-amber-100/95 px-6 py-8 shadow-xl ring-1 ring-amber-300/30 md:px-8 md:py-10"
            style={{
              ...faceStyle,
              transform: "rotateY(180deg)",
              boxShadow: "0 0 48px rgba(245, 200, 66, 0.25)",
            }}
          >
            <p className="text-center font-[family-name:var(--font-handwriting)] text-lg leading-relaxed text-stone-700 whitespace-pre-line md:text-xl md:leading-relaxed">
              {wish.text}
            </p>
          </div>
        </motion.div>
      </motion.button>
    </div>
  );
}

export default function Flashcards({
  flipped,
  onFlip,
  showCelebration,
  onComplete,
}: FlashcardsProps) {
  const allFlipped = flipped.size === FLASHCARD_COUNT;

  const handleFlip = useCallback(
    (id: number) => {
      onFlip(id);
    },
    [onFlip]
  );

  return (
    <div className="relative z-10 flex max-h-[100dvh] flex-col items-center justify-center overflow-y-auto px-4 py-8 text-center md:px-8">
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-3 max-w-lg font-[family-name:var(--font-elegant)] text-3xl font-light tracking-wide text-shadow-warm md:text-5xl"
      >
        A few birthday wishes
      </motion.h2>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.5 }}
        transition={{ delay: 0.2 }}
        className="mb-8 text-sm tracking-widest text-amber-100/50"
      >
        {flipped.size} / {FLASHCARD_COUNT} revealed
      </motion.p>

      <div className="flex w-full max-w-6xl flex-col items-center gap-8 md:flex-row md:items-start md:justify-center md:gap-10">
        {FLASHCARD_WISHES.map((wish, i) => (
          <div
            key={wish.id}
            className="relative w-full max-w-[min(420px,92vw)] md:max-w-[400px]"
          >
            <FlipCard
              wish={wish}
              isFlipped={flipped.has(wish.id)}
              onFlip={handleFlip}
              index={i}
            />
          </div>
        ))}
      </div>

      {!allFlipped && (
        <motion.p
          animate={{ opacity: [0.3, 0.6, 0.3] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="mt-8 text-sm text-amber-100/40"
        >
          Tap each card to reveal a wish
        </motion.p>
      )}

      <AnimatePresence>
        {showCelebration && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="mt-10 flex flex-col items-center gap-6"
          >
            <motion.p
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.6 }}
              className="font-[family-name:var(--font-elegant)] text-2xl text-amber-100/80 text-shadow-warm"
            >
              All wishes revealed ✨
            </motion.p>

            <motion.button
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.9 }}
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.97 }}
              onClick={onComplete}
              className="rounded-full bg-gradient-to-r from-amber-300/20 to-amber-400/10 px-10 py-4 font-[family-name:var(--font-elegant)] text-xl tracking-wider text-amber-100 ring-1 ring-amber-300/30 transition-shadow hover:shadow-[0_0_40px_rgba(245,200,66,0.2)]"
            >
              Continue →
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
