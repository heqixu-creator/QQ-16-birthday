"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { formatTime, useMusic } from "@/context/MusicContext";
import { ALBUM_ART } from "@/data/assets";

interface MusicWidgetProps {
  visible: boolean;
}

export default function MusicWidget({ visible }: MusicWidgetProps) {
  const { isPlaying, currentTime, duration } = useMusic();

  if (!visible) return null;

  const progress = duration > 0 ? (currentTime / duration) * 100 : 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 40, scale: 0.9 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1], delay: 0.3 }}
      className="fixed bottom-4 right-4 z-50 w-[min(340px,calc(100vw-2rem))]"
    >
      <div className="overflow-hidden rounded-xl bg-[#181818] shadow-2xl ring-1 ring-white/10">
        <div className="flex gap-3 p-3">
          <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-md bg-[#282828]">
            <Image
              src={ALBUM_ART}
              alt="Album art"
              fill
              className="object-cover"
              sizes="64px"
            />
          </div>

          <div className="flex min-w-0 flex-1 flex-col justify-center">
            <p className="truncate text-sm font-semibold text-white">
              Intermezzo in A Major, Op. 118 No. 2
            </p>
            <p className="truncate text-xs text-[#b3b3b3]">Johannes Brahms</p>
            <div className="mt-1.5 flex items-center gap-2">
              {isPlaying ? (
                <motion.div
                  className="flex h-3 items-end gap-0.5"
                  animate={{ opacity: [0.5, 1, 0.5] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                >
                  {[0, 1, 2].map((i) => (
                    <motion.div
                      key={i}
                      className="w-0.5 rounded-full bg-[#1db954]"
                      animate={{ height: [4, 10, 6, 12, 4] }}
                      transition={{
                        duration: 0.8,
                        repeat: Infinity,
                        delay: i * 0.15,
                      }}
                    />
                  ))}
                </motion.div>
              ) : (
                <div className="h-3 w-3" />
              )}
              <span className="text-[10px] text-[#1db954]">
                {isPlaying ? "Now playing" : "Paused"}
              </span>
            </div>
          </div>
        </div>

        <div className="px-3 pb-3">
          <div className="h-1 overflow-hidden rounded-full bg-white/10">
            <div
              className="h-full rounded-full bg-[#1db954] transition-[width] duration-100 ease-linear"
              style={{ width: `${progress}%` }}
            />
          </div>
          <div className="mt-1.5 flex justify-between text-[10px] tabular-nums text-[#b3b3b3]">
            <span>{formatTime(currentTime)}</span>
            <span>{formatTime(duration)}</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
