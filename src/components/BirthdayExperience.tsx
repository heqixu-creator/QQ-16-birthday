"use client";

import { useCallback, useEffect, useState } from "react";
import { AnimatePresence } from "framer-motion";
import type { Stage } from "@/types";
import { MEMORIES, MEMORY_COUNT } from "@/data/memories";
import { LETTER_PART_1, LETTER_FINAL } from "@/data/assets";
import { FLASHCARD_COUNT } from "@/data/flashcards";
import StageTransition, { type NavigationDirection } from "./StageTransition";
import StarBackground from "./StarBackground";
import SparkBackground from "./SparkBackground";
import MusicWidget from "./MusicWidget";
import BackButton from "./BackButton";
import PasswordScreen from "./PasswordScreen";
import TurnOnLights from "./TurnOnLights";
import MusicStage from "./MusicStage";
import Envelope from "./Envelope";
import Letter from "./Letter";
import AlbumCover from "./AlbumCover";
import MemoryPage from "./MemoryPage";
import Flashcards from "./Flashcards";
import { useMusic } from "@/context/MusicContext";

/**
 * Main orchestrator for the birthday experience.
 * Single-page, stage-based architecture — no routing.
 */
export default function BirthdayExperience() {
  const { resetMusic } = useMusic();
  const [stage, setStage] = useState<Stage>("password");
  const [memoryIndex, setMemoryIndex] = useState(0);
  const [direction, setDirection] = useState<NavigationDirection>("forward");

  // Persistent global elements
  const [starsVisible, setStarsVisible] = useState(false);
  const [starsRevealing, setStarsRevealing] = useState(false);
  const [starsRevealProgress, setStarsRevealProgress] = useState(0);
  const [starsRichness, setStarsRichness] = useState(0.2);
  const [musicActive, setMusicActive] = useState(false);

  // Bouquet / flashcard state — preserved when navigating back
  const [flippedWishes, setFlippedWishes] = useState<Set<number>>(new Set());
  const [bouquetComplete, setBouquetComplete] = useState(false);

  useEffect(() => {
    const richnessMap: Partial<Record<Stage, number>> = {
      password: 0.2,
      lights: 0.55,
      music: 0.45,
      envelope: 0.5,
      letter1: 0.55,
      "album-intro": 0.6,
      memory: 0.65,
      bouquet: 0.75,
      "final-letter": 0.85,
    };
    const target = richnessMap[stage] ?? starsRichness;
    setStarsRichness(target);
  }, [stage, starsRichness]);

  useEffect(() => {
    if (!starsRevealing) return;

    const duration = 5000;
    const start = performance.now();

    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setStarsRevealProgress(eased);

      if (progress < 1) {
        requestAnimationFrame(tick);
      } else {
        setStarsRevealing(false);
        setStarsVisible(true);
      }
    };

    requestAnimationFrame(tick);
  }, [starsRevealing]);

  const goForward = useCallback((next: Stage) => {
    setDirection("forward");
    setStage(next);
  }, []);

  const handlePasswordSuccess = useCallback(() => {
    goForward("lights");
  }, [goForward]);

  const handleLightsComplete = useCallback(() => {
    goForward("music");
  }, [goForward]);

  const handleLightsStart = useCallback(() => {
    setStarsRevealing(true);
    setStarsRevealProgress(0);
  }, []);

  const handleMusicPlay = useCallback(() => {
    setMusicActive(true);
    setTimeout(() => goForward("envelope"), 800);
  }, [goForward]);

  const handleEnvelopeOpen = useCallback(() => {
    goForward("letter1");
  }, [goForward]);

  const handleLetter1Continue = useCallback(() => {
    goForward("album-intro");
  }, [goForward]);

  const handleAlbumOpen = useCallback(() => {
    setMemoryIndex(0);
    goForward("memory");
  }, [goForward]);

  const handleMemoryNext = useCallback(() => {
    if (memoryIndex < MEMORY_COUNT - 1) {
      setDirection("forward");
      setMemoryIndex((i) => i + 1);
    } else {
      goForward("bouquet");
    }
  }, [memoryIndex, goForward]);

  const handleWishFlip = useCallback((id: number) => {
    setFlippedWishes((prev) => {
      const next = new Set(prev);
      next.add(id);
      if (next.size === FLASHCARD_COUNT) {
        setBouquetComplete(true);
      }
      return next;
    });
  }, []);

  const handleFlashcardsComplete = useCallback(() => {
    goForward("final-letter");
  }, [goForward]);

  const handleRestart = useCallback(() => {
    resetMusic();
    setDirection("forward");
    setStage("password");
    setMemoryIndex(0);
    setStarsVisible(false);
    setStarsRevealing(false);
    setStarsRevealProgress(0);
    setStarsRichness(0.2);
    setMusicActive(false);
    setFlippedWishes(new Set());
    setBouquetComplete(false);
  }, [resetMusic]);

  const handleBack = useCallback(() => {
    setDirection("backward");

    switch (stage) {
      case "lights":
        setStage("password");
        break;
      case "music":
        setStage("lights");
        break;
      case "envelope":
        setStage("music");
        break;
      case "letter1":
        setStage("envelope");
        break;
      case "album-intro":
        setStage("letter1");
        break;
      case "memory":
        if (memoryIndex > 0) {
          setMemoryIndex((i) => i - 1);
        } else {
          setStage("album-intro");
        }
        break;
      case "bouquet":
        setMemoryIndex(MEMORY_COUNT - 1);
        setStage("memory");
        break;
      case "final-letter":
        setStage("bouquet");
        break;
      default:
        break;
    }
  }, [stage, memoryIndex]);

  const showSparks = stage === "password";
  const isPasswordStage = stage === "password";
  const showBackButton = stage !== "password";

  return (
    <main className="relative h-dvh w-full overflow-hidden bg-[#05040a]">
      <div
        className="pointer-events-none fixed inset-0 z-0 transition-all duration-[2000ms]"
        style={{
          opacity: isPasswordStage ? 1 : 0.5,
          background: isPasswordStage
            ? "radial-gradient(ellipse at 50% 85%, rgba(245, 140, 30, 0.04) 0%, transparent 40%), linear-gradient(180deg, #0c0a14 0%, #030208 100%)"
            : "radial-gradient(ellipse at 50% 30%, rgba(200, 180, 255, 0.08) 0%, transparent 50%), radial-gradient(ellipse at 80% 70%, rgba(255, 200, 120, 0.06) 0%, transparent 45%), linear-gradient(180deg, #12101c 0%, #0a0812 100%)",
        }}
      />

      <SparkBackground active={showSparks} />

      <StarBackground
        visible={starsVisible}
        revealing={starsRevealing}
        revealProgress={starsRevealProgress}
        richness={starsRichness}
      />

      <MusicWidget visible={musicActive} />

      <AnimatePresence>
        {showBackButton && <BackButton key="back-nav" onBack={handleBack} />}
      </AnimatePresence>

      <div className="relative z-10 h-full w-full">
        <AnimatePresence mode="wait">
          {stage === "password" && (
            <StageTransition stageKey="password" zoom direction={direction}>
              <PasswordScreen onSuccess={handlePasswordSuccess} />
            </StageTransition>
          )}

          {stage === "lights" && (
            <StageTransition stageKey="lights" direction={direction}>
              <TurnOnLights
                onComplete={handleLightsComplete}
                onRevealStart={handleLightsStart}
              />
            </StageTransition>
          )}

          {stage === "music" && (
            <StageTransition stageKey="music" direction={direction}>
              <MusicStage onPlay={handleMusicPlay} />
            </StageTransition>
          )}

          {stage === "envelope" && (
            <StageTransition stageKey="envelope" direction={direction}>
              <Envelope onOpen={handleEnvelopeOpen} />
            </StageTransition>
          )}

          {stage === "letter1" && (
            <StageTransition stageKey="letter1" direction={direction}>
              <Letter
                imageSrc={LETTER_PART_1}
                imageAlt="Letter part 1"
                onContinue={handleLetter1Continue}
                pageTurn
              />
            </StageTransition>
          )}

          {stage === "album-intro" && (
            <StageTransition stageKey="album-intro" direction={direction}>
              <AlbumCover onOpen={handleAlbumOpen} />
            </StageTransition>
          )}

          {stage === "memory" && (
            <StageTransition stageKey={`memory-${memoryIndex}`} direction={direction}>
              <MemoryPage
                memory={MEMORIES[memoryIndex]}
                index={memoryIndex}
                total={MEMORY_COUNT}
                onNext={handleMemoryNext}
              />
            </StageTransition>
          )}

          {stage === "bouquet" && (
            <StageTransition stageKey="bouquet" direction={direction}>
              <Flashcards
                flipped={flippedWishes}
                onFlip={handleWishFlip}
                showCelebration={bouquetComplete}
                onComplete={handleFlashcardsComplete}
              />
            </StageTransition>
          )}

          {stage === "final-letter" && (
            <StageTransition stageKey="final-letter" direction={direction}>
              <Letter
                imageSrc={LETTER_FINAL}
                imageAlt="Final letter"
                isFinal
                onRestart={handleRestart}
              />
            </StageTransition>
          )}
        </AnimatePresence>
      </div>

      <div
        className="pointer-events-none fixed inset-0 z-20"
        style={{
          background:
            "radial-gradient(ellipse at center, transparent 50%, rgba(0,0,0,0.35) 100%)",
        }}
        aria-hidden
      />
    </main>
  );
}
