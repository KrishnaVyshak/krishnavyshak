import { useState, useEffect } from "react";
import { motion, AnimatePresence, type Variants } from "framer-motion";

interface PreloaderProps {
  onComplete: () => void;
}

// Exactly 15 unique native language greetings
const FIFTEEN_NATIVE_GREETINGS: string[] = [
  "Hello", // 1. English
  "नमस्ते", // 2. Hindi
  "നമസ്കാരം", // 3. Malayalam
  "Bonjour", // 4. French
  "こんにちは", // 6. Japanese
  "Ciao", // 7. Italian
  "Hola", // 8. Spanish
  "你好", // 9. Chinese
];

export default function Preloader({ onComplete }: PreloaderProps) {
  const [index, setIndex] = useState(0);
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
    if (index === FIFTEEN_NATIVE_GREETINGS.length - 1) {
      // Hold final greeting comfortably before sliding out
      const exitTimer = setTimeout(() => {
        setIsExiting(true);
      }, 750);
      return () => clearTimeout(exitTimer);
    }

    // Comfortable, slow reading duration per word: 750ms
    const interval = setTimeout(() => {
      setIndex((prev) => prev + 1);
    }, 650);

    return () => clearTimeout(interval);
  }, [index]);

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

  const currentText = FIFTEEN_NATIVE_GREETINGS[index];

  return (
    <AnimatePresence onExitComplete={onComplete}>
      {!isExiting && (
        <motion.div
          key="preloader"
          exit={{
            y: "-100%",
            transition: {
              duration: 1.1,
              ease: [0.76, 0, 0.24, 1] as const,
              delay: 0.1,
            },
          }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#040404] select-none overflow-hidden"
        >
          {/* Centered Native Welcome Text ONLY - Slightly smaller & elegant typography */}
          <div className="relative flex items-center justify-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 18, filter: "blur(8px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                exit={{ opacity: 0, y: -18, filter: "blur(8px)" }}
                transition={{ duration: 0.35, ease: [0.25, 1, 0.5, 1] }}
                className="flex items-center justify-center text-center"
              >
                {/* Native script welcome text with subtle bullet dot */}
                <h1
                  style={{ fontFamily: "'AwesomeSerif', serif" }}
                  className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-normal text-white tracking-wide leading-none flex items-center gap-4 drop-shadow-[0_0_30px_color-mix(in_srgb,var(--primary-accent)_30%,transparent)]"
                >
                  <span>{currentText}</span>
                </h1>
              </motion.div>
            </AnimatePresence>
          </div>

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
