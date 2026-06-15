"use client";

import { motion } from "framer-motion";
import { useCallback } from "react";
import { useMusic } from "@/context/MusicContext";

interface MusicStageProps {
  onPlay: () => void;
}

export default function MusicStage({ onPlay }: MusicStageProps) {
  const { playMusic } = useMusic();

  const handlePlay = useCallback(() => {
    playMusic();
    onPlay();
  }, [playMusic, onPlay]);

  return (
    <div className="relative z-10 flex flex-col items-center justify-center px-6 text-center">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="mb-4"
      >
        <motion.div
          animate={{ rotate: [0, 5, -5, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          className="mx-auto mb-8 flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-amber-300/20 to-purple-400/10 ring-1 ring-amber-200/20"
        >
          <svg viewBox="0 0 24 24" className="h-10 w-10 text-amber-200/70" fill="currentColor">
            <path d="M12 3v10.55c-.59-.34-1.27-.55-2-.55-2.21 0-4 1.79-4 4s1.79 4 4 4 4-1.79 4-4V7h4V3h-6z" />
          </svg>
        </motion.div>
      </motion.div>

      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.1 }}
        className="mb-10 max-w-lg font-[family-name:var(--font-elegant)] text-3xl font-light tracking-wide text-shadow-warm md:text-5xl"
      >
        Music makes it better
      </motion.h2>

      <motion.button
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, delay: 0.3 }}
        whileHover={{ scale: 1.05, y: -2 }}
        whileTap={{ scale: 0.97 }}
        onClick={handlePlay}
        className="flex items-center gap-3 rounded-full bg-gradient-to-r from-[#1db954]/20 to-emerald-400/10 px-10 py-4 font-[family-name:var(--font-elegant)] text-xl tracking-wider text-emerald-100 ring-1 ring-emerald-400/30 transition-shadow hover:shadow-[0_0_40px_rgba(29,185,84,0.15)]"
      >
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor">
          <path d="M8 5v14l11-7z" />
        </svg>
        Play Music
      </motion.button>
    </div>
  );
}
