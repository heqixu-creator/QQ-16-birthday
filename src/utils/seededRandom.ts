/**
 * Deterministic pseudo-random generator for SSR-safe decorative layouts.
 * Produces identical sequences on server and client (unlike Math.random).
 */
export function createSeededRandom(initialSeed: number) {
  let seed = initialSeed >>> 0;

  return () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 0xffffffff;
  };
}

export function seededBetween(rand: () => number, min: number, max: number) {
  return min + rand() * (max - min);
}
