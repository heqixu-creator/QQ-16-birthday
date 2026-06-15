/**
 * Stage identifiers for the birthday experience journey.
 * All navigation is handled via stage state — no separate routes.
 */
export type Stage =
  | "password"
  | "lights"
  | "music"
  | "envelope"
  | "letter1"
  | "album-intro"
  | "memory"
  | "bouquet"
  | "final-letter";

export interface Memory {
  id: number;
  /** Public paths to memory images */
  images: string[];
  caption: string;
  /** Slight random rotation for polaroid effect (degrees) */
  rotation: number;
  /** Enlarged polaroid + caption for featured memories */
  large?: boolean;
}

export interface FlashcardWish {
  id: number;
  text: string;
}
