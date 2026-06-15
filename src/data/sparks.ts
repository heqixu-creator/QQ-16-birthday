import { createSeededRandom, seededBetween } from "@/utils/seededRandom";

export interface Spark {
  id: number;
  x: number;
  delay: number;
  duration: number;
  size: number;
}

/** Sparse sparks for the dark opening room — fewer, subtler */
export const SPARKS: Spark[] = (() => {
  const rand = createSeededRandom(0x0616);
  return Array.from({ length: 10 }, (_, i) => ({
    id: i,
    x: seededBetween(rand, 10, 90),
    delay: seededBetween(rand, 0, 8),
    duration: seededBetween(rand, 5, 9),
    size: seededBetween(rand, 1.5, 3),
  }));
})();
