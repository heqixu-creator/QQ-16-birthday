"use client";

import { motion } from "framer-motion";
import { SPARKS } from "@/data/sparks";

interface SparkBackgroundProps {
  active?: boolean;
}

/**
 * Subtle sparse sparks for the dark opening room.
 */
export default function SparkBackground({ active = true }: SparkBackgroundProps) {
  if (!active) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-[1] overflow-hidden" aria-hidden>
      {/* Faint warm glow — keyed elements only */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at 50% 95%, rgba(245, 160, 40, 0.05) 0%, transparent 35%)",
        }}
      />

      {SPARKS.map((spark) => (
        <motion.div
          key={spark.id}
          className="absolute rounded-full"
          style={{
            left: `${spark.x}%`,
            bottom: "-5%",
            width: spark.size,
            height: spark.size,
            background: `radial-gradient(circle, rgba(255, 200, 100, 0.7) 0%, rgba(255, 160, 50, 0.25) 60%, transparent 100%)`,
            boxShadow: `0 0 ${spark.size * 2}px rgba(255, 180, 60, 0.25)`,
          }}
          animate={{
            y: [0, -900],
            opacity: [0, 0.35, 0.25, 0],
            scale: [0.4, 0.8, 0.6, 0.2],
          }}
          transition={{
            duration: spark.duration,
            repeat: Infinity,
            delay: spark.delay,
            ease: "easeOut",
          }}
        />
      ))}
    </div>
  );
}
