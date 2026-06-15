"use client";

import { motion } from "framer-motion";
import Image from "next/image";

interface LetterProps {
  imageSrc: string;
  imageAlt: string;
  onContinue?: () => void;
  onRestart?: () => void;
  pageTurn?: boolean;
  isFinal?: boolean;
}

export default function Letter({
  imageSrc,
  imageAlt,
  onContinue,
  onRestart,
  pageTurn = false,
  isFinal = false,
}: LetterProps) {
  const Wrapper = onContinue && !isFinal ? motion.button : motion.div;

  return (
    <motion.div
      className="relative z-10 flex h-full max-h-[100dvh] w-full flex-col items-center justify-center overflow-y-auto px-2 py-4 md:px-4"
      initial={
        pageTurn
          ? { rotateY: -90, opacity: 0, transformPerspective: 1200 }
          : { opacity: 0, y: 30 }
      }
      animate={
        pageTurn
          ? { rotateY: 0, opacity: 1 }
          : { opacity: 1, y: 0 }
      }
      transition={{
        duration: isFinal ? 1.4 : 1,
        ease: [0.22, 1, 0.36, 1],
      }}
      style={{ transformStyle: "preserve-3d" }}
    >
      <Wrapper
        onClick={onContinue}
        whileHover={onContinue && !isFinal ? { scale: 1.005 } : undefined}
        whileTap={onContinue && !isFinal ? { scale: 0.995 } : undefined}
        className={`group relative flex w-full max-w-[min(960px,98vw)] flex-col items-center focus:outline-none ${onContinue && !isFinal ? "cursor-pointer" : ""}`}
        style={{
          filter: "drop-shadow(0 20px 50px rgba(0,0,0,0.4))",
        }}
      >
        <div className="relative w-full">
          <Image
            src={imageSrc}
            alt={imageAlt}
            width={1200}
            height={1600}
            className="h-auto max-h-[min(88vh,1100px)] w-full object-contain"
            priority={pageTurn || isFinal}
            quality={95}
            sizes="(max-width: 768px) 98vw, 960px"
          />
        </div>

        {onContinue && !isFinal && (
          <motion.p
            className="mt-4 text-center text-sm tracking-widest text-amber-100/40 uppercase group-hover:text-amber-100/70"
            animate={{ y: [0, -3, 0] }}
            transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
          >
            Continue →
          </motion.p>
        )}

        {isFinal && (
          <motion.p
            className="mt-4 text-center font-[family-name:var(--font-handwriting)] text-2xl text-amber-100/60"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2, duration: 1 }}
          >
            ♥
          </motion.p>
        )}
      </Wrapper>

      {isFinal && onRestart && (
        <motion.button
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.6, duration: 0.8 }}
          whileHover={{ scale: 1.05, y: -2 }}
          whileTap={{ scale: 0.97 }}
          onClick={onRestart}
          className="mt-8 rounded-full bg-gradient-to-r from-amber-300/15 to-amber-400/8 px-10 py-3.5 font-[family-name:var(--font-elegant)] text-lg tracking-wider text-amber-100/80 ring-1 ring-amber-300/25 transition-shadow hover:text-amber-50 hover:shadow-[0_0_32px_rgba(245,200,66,0.15)]"
        >
          Relive the Journey
        </motion.button>
      )}
    </motion.div>
  );
}
