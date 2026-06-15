"use client";

import { motion } from "framer-motion";
import { useMemo } from "react";
import { getBokehForRichness, getStarsForRichness } from "@/data/stars";

interface StarBackgroundProps {
  visible: boolean;
  richness?: number;
  revealing?: boolean;
  revealProgress?: number;
}

/**
 * Colourful twinkling star field with soft bokeh particles.
 * Inspired by warm bokeh photography — recreated in code.
 */
export default function StarBackground({
  visible,
  richness = 0.3,
  revealing = false,
  revealProgress = 1,
}: StarBackgroundProps) {
  const stars = useMemo(() => getStarsForRichness(richness), [richness]);
  const bokeh = useMemo(() => getBokehForRichness(richness), [richness]);

  if (!visible && !revealing) return null;

  const effectiveOpacity = revealing ? revealProgress : visible ? 1 : 0;
  const bloomIntensity = revealing
    ? revealProgress
    : visible
      ? 0.6 + richness * 0.4
      : 0;

  return (
    <div
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      aria-hidden
    >
      {/* Colourful ambient bloom — intensifies on reveal */}
      <motion.div
        className="absolute inset-0"
        animate={{ opacity: bloomIntensity * effectiveOpacity }}
        style={{
          background: `
            radial-gradient(ellipse at 20% 30%, rgba(255, 180, 120, 0.18) 0%, transparent 45%),
            radial-gradient(ellipse at 75% 25%, rgba(200, 180, 255, 0.15) 0%, transparent 40%),
            radial-gradient(ellipse at 50% 70%, rgba(168, 216, 255, 0.12) 0%, transparent 50%),
            radial-gradient(ellipse at 85% 80%, rgba(255, 180, 200, 0.1) 0%, transparent 45%)
          `,
        }}
        transition={{ duration: 2, ease: "easeOut" }}
      />

      {/* Soft bokeh orbs */}
      {bokeh.map((particle) => {
        const visibleAt = revealing
          ? revealProgress > particle.revealOrder
          : true;

        return (
          <motion.div
            key={`bokeh-${particle.id}`}
            className="absolute rounded-full"
            style={{
              left: `${particle.x}%`,
              top: `${particle.y}%`,
              width: particle.size,
              height: particle.size,
              background: `radial-gradient(circle, ${particle.color}88 0%, ${particle.color}22 50%, transparent 70%)`,
              filter: `blur(${particle.blur}px)`,
              transform: "translate(-50%, -50%)",
            }}
            initial={{ opacity: 0, scale: 0 }}
            animate={
              visibleAt
                ? {
                    opacity: [
                      particle.opacity * effectiveOpacity * 0.5,
                      particle.opacity * effectiveOpacity,
                      particle.opacity * effectiveOpacity * 0.6,
                    ],
                    scale: [0.9, 1.05, 0.95],
                    x: [0, particle.driftX, 0],
                    y: [0, particle.driftY, 0],
                  }
                : { opacity: 0, scale: 0 }
            }
            transition={{
              opacity: {
                duration: particle.pulseDuration,
                repeat: Infinity,
                ease: "easeInOut",
              },
              scale: {
                duration: particle.pulseDuration * 1.2,
                repeat: Infinity,
                ease: "easeInOut",
              },
              x: {
                duration: 28 + particle.id % 12,
                repeat: Infinity,
                ease: "easeInOut",
              },
              y: {
                duration: 32 + particle.id % 10,
                repeat: Infinity,
                ease: "easeInOut",
              },
            }}
          />
        );
      })}

      {/* Bright coloured stars */}
      {stars.map((star, index) => {
        const starRevealThreshold = index / stars.length;
        const starVisible = revealing
          ? revealProgress > starRevealThreshold
          : true;

        return (
          <motion.div
            key={star.id}
            className="absolute rounded-full"
            style={{
              left: `${star.x}%`,
              top: `${star.y}%`,
              width: star.size,
              height: star.size,
              background: star.color,
              boxShadow: `0 0 ${star.glowSize}px ${star.color}, 0 0 ${star.glowSize * 1.5}px ${star.color}88`,
              transform: "translate(-50%, -50%)",
            }}
            initial={{ opacity: 0, scale: 0 }}
            animate={
              starVisible
                ? {
                    opacity: [
                      star.opacity * effectiveOpacity * 0.5,
                      star.opacity * effectiveOpacity,
                      star.opacity * effectiveOpacity * 0.65,
                    ],
                    scale: [0.8, 1.2, 0.9],
                    x: [0, star.driftX, 0],
                    y: [0, star.driftY, 0],
                  }
                : { opacity: 0, scale: 0 }
            }
            transition={{
              opacity: {
                duration: star.twinkleDuration,
                repeat: Infinity,
                delay: star.twinkleDelay,
                ease: "easeInOut",
              },
              scale: {
                duration: star.twinkleDuration * 0.8,
                repeat: Infinity,
                delay: star.twinkleDelay,
                ease: "easeInOut",
              },
              x: {
                duration: 18 + (index % 10),
                repeat: Infinity,
                ease: "easeInOut",
              },
              y: {
                duration: 22 + (index % 8),
                repeat: Infinity,
                ease: "easeInOut",
              },
            }}
          />
        );
      })}

      {/* Reveal flash bloom */}
      {revealing && revealProgress > 0.1 && (
        <motion.div
          className="absolute inset-0"
          initial={{ opacity: 0 }}
          animate={{ opacity: revealProgress * 0.25 }}
          style={{
            background:
              "radial-gradient(ellipse at center, rgba(255, 220, 150, 0.3) 0%, transparent 60%)",
          }}
        />
      )}
    </div>
  );
}
