"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { BIRTHDAY_MUSIC } from "@/data/assets";

interface MusicContextValue {
  playMusic: () => void;
  resetMusic: () => void;
  isPlaying: boolean;
  currentTime: number;
  duration: number;
}

const MusicContext = createContext<MusicContextValue | null>(null);

function formatTime(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds < 0) return "0:00";
  const m = Math.floor(seconds / 60);
  const s = Math.floor(seconds % 60);
  return `${m}:${s.toString().padStart(2, "0")}`;
}

export { formatTime };

/**
 * Global audio — mounted once for the app lifetime.
 * Music persists across all stage transitions until reset.
 */
export function MusicProvider({ children }: { children: ReactNode }) {
  const audioRef = useRef<HTMLAudioElement>(null);
  const hasStarted = useRef(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    audio.loop = true;

    const onTimeUpdate = () => setCurrentTime(audio.currentTime);
    const onDurationChange = () => {
      if (Number.isFinite(audio.duration)) {
        setDuration(audio.duration);
      }
    };
    const onPlay = () => setIsPlaying(true);
    const onPause = () => setIsPlaying(false);
    const onLoadedMetadata = () => onDurationChange();

    audio.addEventListener("timeupdate", onTimeUpdate);
    audio.addEventListener("durationchange", onDurationChange);
    audio.addEventListener("loadedmetadata", onLoadedMetadata);
    audio.addEventListener("play", onPlay);
    audio.addEventListener("pause", onPause);

    return () => {
      audio.removeEventListener("timeupdate", onTimeUpdate);
      audio.removeEventListener("durationchange", onDurationChange);
      audio.removeEventListener("loadedmetadata", onLoadedMetadata);
      audio.removeEventListener("play", onPlay);
      audio.removeEventListener("pause", onPause);
    };
  }, []);

  const playMusic = useCallback(() => {
    if (hasStarted.current) return;
    hasStarted.current = true;

    const audio = audioRef.current;
    if (!audio) return;

    audio.loop = true;
    audio.play().catch(console.warn);
  }, []);

  const resetMusic = useCallback(() => {
    const audio = audioRef.current;
    if (audio) {
      audio.pause();
      audio.currentTime = 0;
    }
    hasStarted.current = false;
    setIsPlaying(false);
    setCurrentTime(0);
  }, []);

  return (
    <MusicContext.Provider
      value={{
        playMusic,
        resetMusic,
        isPlaying,
        currentTime,
        duration,
      }}
    >
      <audio
        ref={audioRef}
        src={BIRTHDAY_MUSIC}
        preload="auto"
        loop
        className="hidden"
        aria-hidden
      />
      {children}
    </MusicContext.Provider>
  );
}

export function useMusic() {
  const ctx = useContext(MusicContext);
  if (!ctx) {
    throw new Error("useMusic must be used within MusicProvider");
  }
  return ctx;
}
