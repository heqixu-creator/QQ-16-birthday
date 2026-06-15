"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { useState } from "react";
import type { Memory } from "@/types";

interface MemoryPageProps {
  memory: Memory;
  index: number;
  total: number;
  onNext: () => void;
}

interface PolaroidPhotoProps {
  src: string;
  alt: string;
  tilt?: number;
  large?: boolean;
}

function PolaroidPhoto({ src, alt, tilt = 0, large = false }: PolaroidPhotoProps) {
  const [aspectRatio, setAspectRatio] = useState<number | null>(null);

  return (
    <div
      className="relative w-full overflow-hidden bg-stone-100"
      style={{
        aspectRatio: aspectRatio ?? 4 / 5,
        transform: tilt ? `rotate(${tilt}deg)` : undefined,
        maxHeight: large ? "min(70vh, 720px)" : undefined,
      }}
    >
      <Image
        src={src}
        alt={alt}
        fill
        className="object-contain"
        sizes={large ? "(max-width: 640px) 94vw, 760px" : "(max-width: 640px) 88vw, 400px"}
        onLoad={(e) => {
          const img = e.currentTarget;
          if (img.naturalWidth && img.naturalHeight) {
            setAspectRatio(img.naturalWidth / img.naturalHeight);
          }
        }}
      />
    </div>
  );
}

export default function MemoryPage({
  memory,
  index,
  total,
  onNext,
}: MemoryPageProps) {
  const isLarge = memory.large === true;
  const isMulti = memory.images.length > 1;

  const frameWidth = isLarge
    ? isMulti
      ? "min(900px, 96vw)"
      : "min(760px, 94vw)"
    : isMulti
      ? "min(640px, 94vw)"
      : "min(400px, 90vw)";

  const captionClass = isLarge
    ? "mt-6 max-w-3xl px-4 text-center font-[family-name:var(--font-handwriting)] text-3xl leading-relaxed text-amber-50/90 whitespace-pre-line md:mt-8 md:text-4xl md:leading-relaxed"
    : "mt-5 max-w-2xl px-4 text-center font-[family-name:var(--font-handwriting)] text-xl leading-relaxed text-amber-50/90 whitespace-pre-line md:mt-6 md:text-2xl md:leading-relaxed";

  return (
    <motion.div
      key={memory.id}
      initial={{ opacity: 0, scale: 0.92, rotateY: 10 }}
      animate={{ opacity: 1, scale: 1, rotateY: 0 }}
      exit={{ opacity: 0, scale: 1.05, x: -60, filter: "blur(4px)" }}
      transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      className="relative z-10 flex max-h-[100dvh] flex-col items-center justify-center overflow-y-auto px-3 py-5 md:px-4 md:py-6"
    >
      <p className="mb-3 text-sm tracking-widest text-amber-100/40">
        {index + 1} / {total}
      </p>

      <motion.button
        onClick={onNext}
        whileHover={{ scale: 1.01 }}
        whileTap={{ scale: 0.99 }}
        className={`group flex w-full cursor-pointer flex-col items-center focus:outline-none ${isLarge ? "max-w-4xl" : "max-w-2xl"}`}
        style={{ filter: "drop-shadow(0 20px 50px rgba(0,0,0,0.35))" }}
      >
        <motion.div
          animate={{
            rotate: [memory.rotation, memory.rotation + 0.8, memory.rotation - 0.5, memory.rotation],
            y: [0, -6, 2, 0],
            x: [0, 3, -2, 0],
          }}
          transition={{
            duration: 6 + index,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className={`relative bg-[#faf6ef] shadow-xl ${isLarge ? "p-4 md:p-6" : "p-3 md:p-4"}`}
          style={{ width: frameWidth }}
        >
          <div
            className="absolute -top-2 left-1/2 z-10 h-6 w-16 -translate-x-1/2 rotate-1 bg-amber-100/40 opacity-70"
            style={{ clipPath: "polygon(2% 0%, 98% 5%, 96% 100%, 4% 95%)" }}
          />

          <div
            className={`grid gap-2 ${isMulti ? "grid-cols-1 sm:grid-cols-2" : "grid-cols-1"}`}
          >
            {memory.images.map((src, i) => (
              <PolaroidPhoto
                key={src}
                src={src}
                alt={`Memory ${index + 1} photo ${i + 1}`}
                tilt={isMulti ? (i % 2 === 0 ? -1.5 : 1.5) : 0}
                large={isLarge}
              />
            ))}
          </div>
        </motion.div>

        <p className={captionClass}>{memory.caption}</p>

        <motion.p
          className="mt-4 text-sm tracking-widest text-amber-100/40 uppercase group-hover:text-amber-100/70"
          animate={{ opacity: [0.4, 0.7, 0.4] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          {index < total - 1 ? "Next memory →" : "Continue →"}
        </motion.p>
      </motion.button>
    </motion.div>
  );
}
