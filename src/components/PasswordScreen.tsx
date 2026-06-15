"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { LOGIN_PIC } from "@/data/assets";

const CORRECT_PASSWORD = "0616";
const MAX_LENGTH = 4;

interface PasswordScreenProps {
  onSuccess: () => void;
}

export default function PasswordScreen({ onSuccess }: PasswordScreenProps) {
  const [input, setInput] = useState("");
  const [shake, setShake] = useState(false);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const inputRef = useRef(input);
  const transitioningRef = useRef(isTransitioning);

  inputRef.current = input;
  transitioningRef.current = isTransitioning;

  const triggerWrong = useCallback(() => {
    setShake(true);
    setTimeout(() => {
      setInput("");
      setShake(false);
    }, 600);
  }, []);

  const trySubmit = useCallback(
    (code: string) => {
      if (transitioningRef.current) return;
      if (code.length !== MAX_LENGTH) return;

      if (code === CORRECT_PASSWORD) {
        setIsTransitioning(true);
        setTimeout(onSuccess, 600);
      } else {
        triggerWrong();
      }
    },
    [onSuccess, triggerWrong]
  );

  const handleDigit = useCallback(
    (digit: string) => {
      if (transitioningRef.current) return;

      setInput((prev) => {
        if (prev.length >= MAX_LENGTH) return prev;
        const next = prev + digit;
        if (next.length === MAX_LENGTH) {
          setTimeout(() => trySubmit(next), 0);
        }
        return next;
      });
    },
    [trySubmit]
  );

  const handleBackspace = useCallback(() => {
    if (transitioningRef.current) return;
    setInput((prev) => prev.slice(0, -1));
  }, []);

  const handleClear = useCallback(() => {
    if (transitioningRef.current) return;
    setInput("");
  }, []);

  const handleEnter = useCallback(() => {
    trySubmit(inputRef.current);
  }, [trySubmit]);

  // Global keyboard input — no focus required
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (transitioningRef.current) return;

      if (e.key >= "0" && e.key <= "9") {
        e.preventDefault();
        handleDigit(e.key);
        return;
      }

      if (e.key === "Backspace") {
        e.preventDefault();
        handleBackspace();
        return;
      }

      if (e.key === "Delete") {
        e.preventDefault();
        handleClear();
        return;
      }

      if (e.key === "Enter") {
        e.preventDefault();
        handleEnter();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [handleDigit, handleBackspace, handleClear, handleEnter]);

  const digits = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "", "0", "⌫"];

  return (
    <motion.div
      className="relative z-10 flex h-full w-full max-w-6xl flex-col items-center gap-8 px-6 py-8 md:flex-row md:gap-14 md:px-12"
      animate={
        isTransitioning
          ? { scale: 1.08, opacity: 0, filter: "blur(4px)" }
          : { scale: 1, opacity: 1, filter: "blur(0px)" }
      }
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="flex flex-1 flex-col items-center gap-5 md:items-start">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative w-full max-w-md overflow-hidden rounded-2xl ring-1 ring-amber-300/15"
          style={{
            boxShadow:
              "0 0 60px rgba(245, 180, 50, 0.12), 0 20px 50px rgba(0,0,0,0.5)",
          }}
        >
          <Image
            src={LOGIN_PIC}
            alt="Birthday"
            width={800}
            height={1000}
            className="h-auto max-h-[min(52vh,520px)] w-full object-contain"
            priority
            quality={95}
            sizes="(max-width: 768px) 88vw, 420px"
          />
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-center font-[family-name:var(--font-elegant)] text-4xl font-light tracking-wide text-amber-100/90 text-shadow-warm md:text-left md:text-5xl"
        >
          Happy 16th Birthday!
        </motion.h1>
      </div>

      <motion.div
        initial={{ opacity: 0, x: 30 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8, delay: 0.3 }}
        className="flex flex-1 flex-col items-center"
      >
        <p className="mb-6 font-[family-name:var(--font-elegant)] text-lg text-amber-100/50 italic">
          Enter the magic number
        </p>

        <motion.div
          animate={shake ? { x: [-8, 8, -6, 6, -3, 3, 0] } : { x: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-8 flex gap-4"
        >
          {Array.from({ length: MAX_LENGTH }).map((_, i) => (
            <div
              key={i}
              className={`h-3 w-3 rounded-full transition-all duration-300 ${
                i < input.length
                  ? "scale-110 bg-amber-300 shadow-[0_0_14px_rgba(245,200,66,0.7)]"
                  : "bg-amber-200/15 ring-1 ring-amber-200/20"
              }`}
            />
          ))}
        </motion.div>

        <div className="grid grid-cols-3 gap-3">
          {digits.map((digit, i) => {
            if (digit === "") return <div key={i} />;

            const isBackspace = digit === "⌫";

            return (
              <motion.button
                key={i}
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => (isBackspace ? handleBackspace() : handleDigit(digit))}
                className={`flex h-14 w-14 items-center justify-center rounded-2xl text-xl font-medium transition-colors md:h-16 md:w-16 ${
                  isBackspace
                    ? "bg-white/5 text-amber-200/50 hover:bg-white/8"
                    : "bg-white/6 text-amber-50/90 shadow-lg ring-1 ring-amber-200/15 hover:bg-amber-200/10 hover:ring-amber-200/30 hover:shadow-[0_0_24px_rgba(245,200,66,0.15)]"
                }`}
              >
                {digit}
              </motion.button>
            );
          })}
        </div>
      </motion.div>
    </motion.div>
  );
}
