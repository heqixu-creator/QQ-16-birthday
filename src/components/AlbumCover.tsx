"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { ALBUM_COVER } from "@/data/assets";

interface AlbumCoverProps {
  onOpen: () => void;
}

/**
 * Stage 6 — Scrapbook-style album cover.
 */
export default function AlbumCover({ onOpen }: AlbumCoverProps) {
  return (
    <div className="relative z-10 flex flex-col items-center justify-center px-6 text-center">
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="mb-10 max-w-xl font-[family-name:var(--font-elegant)] text-2xl font-light tracking-wide text-shadow-warm md:text-4xl"
      >
        Our little album{" "}
        <span className="text-amber-200/70 italic">
          (a few favourite moments with you :D)
        </span>
      </motion.h2>

      <motion.button
        initial={{ opacity: 0, y: 30, rotate: -2 }}
        animate={{ opacity: 1, y: 0, rotate: 0 }}
        transition={{ duration: 0.9, delay: 0.2 }}
        whileHover={{ scale: 1.04, y: -8, rotate: 1 }}
        whileTap={{ scale: 0.98 }}
        onClick={onOpen}
        className="group relative cursor-pointer focus:outline-none"
        style={{ filter: "drop-shadow(0 16px 40px rgba(0,0,0,0.45))" }}
      >
        <div className="scrapbook-texture relative h-64 w-56 overflow-hidden rounded-r-lg rounded-l-sm md:h-80 md:w-72">
          <div className="absolute top-0 bottom-0 left-0 w-4 bg-gradient-to-r from-[#1a1208] to-[#2a1f14] shadow-inner" />

          <div className="absolute inset-0 left-4 overflow-hidden">
            <Image
              src={ALBUM_COVER}
              alt="Album cover"
              fill
              className="object-cover"
              sizes="(max-width: 768px) 224px, 288px"
            />
          </div>

          <div className="pointer-events-none absolute inset-0 left-4 bg-gradient-to-br from-white/5 via-transparent to-black/25" />
        </div>

        <motion.p
          className="mt-6 text-sm tracking-widest text-amber-100/50 uppercase group-hover:text-amber-100/80"
          animate={{ y: [0, -4, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          Open album →
        </motion.p>
      </motion.button>
    </div>
  );
}
