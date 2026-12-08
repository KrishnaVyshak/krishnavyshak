import { useState, useEffect } from "react";
import { motion, AnimatePresence, type Variants } from "framer-motion";

interface PreloaderProps {
  onComplete: () => void;
}

// Two halves of the "K" logo (src/assets/logo.svg), drawn as 2px outlines
// Upper path is rotated to start just past its bottom-left corner, drawing up the left edge
const LOGO_UPPER =
  "M1 143.009V10.073C1 7.09065 4.87946 5.93525 6.51116 8.43161L40.007 59.6773C41.7391 62.3273 45.232 63.1755 47.9865 61.6152L137.374 10.9811C140.417 9.25723 143.448 13.2502 140.969 15.7176L9.52734 146.552C6.37419 149.691 1 147.458 1 143.009Z";
// Lower path is rotated to start just past its top tip, drawing anticlockwise
// (down the left edge → along the bottom → up the diagonal → over the tip)
const LOGO_LOWER =
  "M57.8099 112.538L5.15659 164.6C2.49679 167.23 1 170.815 1 174.555V248.168C1 251.884 5.62493 253.592 8.03998 250.768L41.1664 212.031C43.7908 208.962 48.1377 208.017 51.7995 209.719L145.949 253.474C149.53 255.139 153.101 251.158 151.059 247.778L70.2818 114.09C67.6052 109.66 61.4903 108.899 57.8099 112.538Z";

// Stroke timing (seconds)
const DRAW_DURATION = 1.4;
const HANDOFF_OVERLAP = 0.2; // lower half starts this long before the upper half finishes
const LOWER_DELAY = DRAW_DURATION - HANDOFF_OVERLAP;
const HOLD_AFTER_DRAW = 0.45; // pause on the completed logo before revealing the page
const DRAW_EASE = [0.65, 0, 0.35, 1] as const;

export default function Preloader({ onComplete }: PreloaderProps) {
  const [dimension, setDimension] = useState({ width: 0, height: 0 });
  const [isExiting, setIsExiting] = useState(false);

  useEffect(() => {
    setDimension({ width: window.innerWidth, height: window.innerHeight });
    const handleResize = () => {
      setDimension({ width: window.innerWidth, height: window.innerHeight });
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    const total = (LOWER_DELAY + DRAW_DURATION + HOLD_AFTER_DRAW) * 1000;
    const exitTimer = setTimeout(() => setIsExiting(true), total);
    return () => clearTimeout(exitTimer);
  }, []);

  const initialPath = `M0 0 L${dimension.width} 0 L${dimension.width} ${dimension.height} L0 ${dimension.height} Z`;
  const targetPath = `M0 0 L${dimension.width} 0 L${dimension.width} 0 Q${dimension.width / 2} 0 0 0 Z`;

  const curveVariants: Variants = {
    initial: {
      d: initialPath,
      transition: { duration: 0.9, ease: [0.76, 0, 0.24, 1] as const },
    },
    exit: {
      d: targetPath,
      transition: { duration: 1.1, ease: [0.76, 0, 0.24, 1] as const },
    },
  };

  return (
    <AnimatePresence onExitComplete={onComplete}>
      {!isExiting && (
        <motion.div
          key="preloader"
          exit={{
            y: "-100%",
            transition: {
              duration: 0.8,
              ease: [0.76, 0, 0.24, 1] as const,
              delay: 0.05,
            },
          }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#040404] select-none overflow-hidden"
        >
          {/* Logo stroke-draw animation */}
          <motion.svg
            viewBox="0 0 158 259"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="relative h-28 sm:h-36 md:h-44 w-auto overflow-visible drop-shadow-[0_0_30px_color-mix(in_srgb,var(--primary-accent)_30%,transparent)]"
            exit={{ opacity: 0, scale: 0.96, transition: { duration: 0.4, ease: [0.76, 0, 0.24, 1] } }}
          >
            {[LOGO_UPPER, LOGO_LOWER].map((d, i) => (
              <motion.path
                key={i}
                d={d}
                stroke="white"
                strokeWidth={2}
                strokeLinejoin="round"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{
                  pathLength: { duration: DRAW_DURATION, ease: DRAW_EASE, delay: i * LOWER_DELAY },
                  opacity: { duration: 0.15, delay: i * LOWER_DELAY },
                }}
              />
            ))}
          </motion.svg>

          {/* Skip button */}
          <motion.button
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8, duration: 0.5 }}
            onClick={() => setIsExiting(true)}
            className="absolute bottom-7 right-7 sm:bottom-9 sm:right-9 flex items-center gap-1.5 text-white/30 hover:text-white/70 transition-colors duration-300 text-[11px] sm:text-xs font-sans tracking-[0.18em] uppercase cursor-pointer select-none group"
          >
            <span>Skip</span>
            <svg
              className="w-3 h-3 opacity-60 group-hover:translate-x-0.5 transition-transform duration-300"
              viewBox="0 0 12 12"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M2 6h8M7 3l3 3-3 3"
                stroke="currentColor"
                strokeWidth="1.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </motion.button>

          {/* SVG liquid curve transition curtain */}
          {dimension.width > 0 && (
            <svg className="absolute top-0 left-0 w-full h-[calc(100%+300px)] pointer-events-none fill-[#040404] -z-10">
              <motion.path
                variants={curveVariants}
                initial="initial"
                exit="exit"
              />
            </svg>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
