import { createSeededRandom, seededBetween } from "@/utils/seededRandom";

/** Bokeh-inspired palette (warm gold, soft pink, light blue, lavender, white) */
export const PARTICLE_COLORS = [
  "#FFD87A", // warm gold
  "#FFB4C8", // soft pink
  "#A8D8FF", // light blue
  "#C8B4FF", // lavender
  "#FFFFFF", // white
  "#FFE4B5", // pale gold
  "#E8B4FF", // soft violet
] as const;

export interface Star {
  id: number;
  x: number;
  y: number;
  size: number;
  opacity: number;
  twinkleDelay: number;
  twinkleDuration: number;
  driftX: number;
  driftY: number;
  color: string;
  glowSize: number;
}

export interface BokehParticle {
  id: number;
  x: number;
  y: number;
  size: number;
  opacity: number;
  color: string;
  blur: number;
  driftX: number;
  driftY: number;
  pulseDuration: number;
  revealOrder: number;
}

export const MAX_STARS = 160;
export const MAX_BOKEH = 45;

export const STAR_POOL: Star[] = (() => {
  const rand = createSeededRandom(0x1606);
  return Array.from({ length: MAX_STARS }, (_, i) => {
    const color = PARTICLE_COLORS[i % PARTICLE_COLORS.length];
    const size = seededBetween(rand, 1.5, 4.5);
    return {
      id: i,
      x: seededBetween(rand, 0, 100),
      y: seededBetween(rand, 0, 100),
      size,
      opacity: seededBetween(rand, 0.5, 1),
      twinkleDelay: seededBetween(rand, 0, 4),
      twinkleDuration: seededBetween(rand, 1.8, 4),
      driftX: seededBetween(rand, -12, 12),
      driftY: seededBetween(rand, -10, 10),
      color,
      glowSize: size * seededBetween(rand, 3, 6),
    };
  });
})();

export const BOKEH_POOL: BokehParticle[] = (() => {
  const rand = createSeededRandom(0xb0ce11);
  return Array.from({ length: MAX_BOKEH }, (_, i) => ({
    id: i,
    x: seededBetween(rand, 0, 100),
    y: seededBetween(rand, 0, 100),
    size: seededBetween(rand, 24, 90),
    opacity: seededBetween(rand, 0.12, 0.35),
    color: PARTICLE_COLORS[i % PARTICLE_COLORS.length],
    blur: seededBetween(rand, 8, 24),
    driftX: seededBetween(rand, -18, 18),
    driftY: seededBetween(rand, -14, 14),
    pulseDuration: seededBetween(rand, 4, 9),
    revealOrder: i / MAX_BOKEH,
  }));
})();

export function getStarsForRichness(richness: number): Star[] {
  const count = Math.floor(60 + richness * 100);
  return STAR_POOL.slice(0, count);
}

export function getBokehForRichness(richness: number): BokehParticle[] {
  const count = Math.floor(20 + richness * 25);
  return BOKEH_POOL.slice(0, count);
}
