"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { useState } from "react";
import { LETTER_UNOPENED } from "@/data/assets";

interface EnvelopeProps {
  onOpen: () => void;
}

export default function Envelope({ onOpen }: EnvelopeProps) {
  const [isOpening, setIsOpening] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  const handleClick = () => {
    if (isOpening) return;
    setIsOpening(true);
    setTimeout(onOpen, 1400);
  };

  return (
    <div className="relative z-10 flex h-full max-h-[100dvh] flex-col items-center justify-center px-2 py-4 text-center md:px-4">
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="mb-6 max-w-lg font-[family-name:var(--font-elegant)] text-2xl font-light tracking-wide text-shadow-warm md:mb-8 md:text-5xl"
      >
        A little something for you
      </motion.h2>

      <motion.button
        onClick={handleClick}
        onHoverStart={() => setIsHovered(true)}
        onHoverEnd={() => setIsHovered(false)}
        disabled={isOpening}
        animate={
          isOpening
            ? { y: -40, scale: 1.04, rotateX: 8 }
            : isHovered
              ? { y: -12, scale: 1.02 }
              : { y: 0, scale: 1 }
        }
        transition={{ duration: isOpening ? 0.8 : 0.4, ease: [0.22, 1, 0.36, 1] }}
        className="relative cursor-pointer focus:outline-none"
        style={{
          perspective: 1000,
          filter: isHovered || isOpening
            ? "drop-shadow(0 28px 56px rgba(0,0,0,0.5))"
            : "drop-shadow(0 14px 32px rgba(0,0,0,0.35))",
        }}
      >
        <motion.div
          animate={isOpening ? { scale: 1.03, opacity: 0.92 } : { scale: 1, opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="relative overflow-hidden rounded-sm"
        >
          <Image
            src={LETTER_UNOPENED}
            alt="Unopened letter"
            width={1200}
            height={1600}
            className="h-auto max-h-[min(78vh,1000px)] w-[min(720px,94vw)] object-contain"
            priority
            quality={95}
            sizes="(max-width: 768px) 94vw, 720px"
          />

          <motion.div
            className="pointer-events-none absolute inset-0"
            animate={{ opacity: isHovered ? 0.12 : 0 }}
            style={{
              background:
                "radial-gradient(ellipse at center, rgba(245, 200, 66, 0.5) 0%, transparent 70%)",
            }}
          />
        </motion.div>

        {!isOpening && (
          <motion.p
            animate={{ opacity: isHovered ? 1 : 0.4 }}
            className="mt-3 text-sm tracking-widest text-amber-100/60 uppercase"
          >
            Tap to open
          </motion.p>
        )}
      </motion.button>
    </div>
  );
}
