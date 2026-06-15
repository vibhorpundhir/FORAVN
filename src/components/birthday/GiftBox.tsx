import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import confetti from "canvas-confetti";

export function GiftBox() {
  const [opened, setOpened] = useState(false);

  const handleOpen = () => {
    if (opened) return;
    setOpened(true);
    const isMobile = typeof window !== "undefined" && window.innerWidth < 640;
    const count = isMobile ? 80 : 140;
    const burst = (origin: { x: number; y: number }) =>
      confetti({
        particleCount: count,
        spread: 100,
        origin,
        colors: ["#e8728c", "#ffd9b8", "#e6d7f2", "#fadadd"],
      });
    burst({ x: 0.5, y: 0.55 });
    setTimeout(() => burst({ x: 0.3, y: 0.6 }), 200);
    setTimeout(() => burst({ x: 0.7, y: 0.6 }), 400);
  };

  return (
    <section className="relative px-6 py-16 sm:py-24">
      <div className="mx-auto max-w-xl text-center">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="font-display text-2xl leading-snug sm:text-5xl"
          style={{ color: "var(--color-rose-deep)" }}
        >
          Ek chhoti si surprise hai aapke liye…
        </motion.h2>

        <div className="relative mt-10 flex h-80 items-end justify-center sm:mt-12 sm:h-72">
          <button
            onClick={handleOpen}
            className="relative inline-flex min-h-[44px] min-w-[44px] items-center justify-center p-2"
            aria-label="Open gift"
          >
            <svg viewBox="0 0 200 200" className="h-64 w-64 sm:h-60 sm:w-60" style={{ filter: "drop-shadow(0 12px 30px rgba(232,114,140,0.4))" }}>
              {/* Box base */}
              <rect x="35" y="90" width="130" height="90" rx="6" fill="#e8728c" />
              <rect x="92" y="90" width="16" height="90" fill="#fadadd" />
              {/* Lid */}
              <motion.g
                animate={opened ? { y: -90, rotate: -18 } : { y: 0, rotate: 0 }}
                transition={{ type: "spring", duration: 1 }}
                style={{ transformOrigin: "100px 90px" }}
              >
                <rect x="28" y="75" width="144" height="28" rx="6" fill="#c5476a" />
                <rect x="92" y="75" width="16" height="28" fill="#fadadd" />
              </motion.g>
              {/* Bow */}
              <motion.g
                animate={opened ? { y: -130, opacity: 0, rotate: 40 } : { y: 0, opacity: 1, rotate: 0 }}
                transition={{ duration: 1 }}
                style={{ transformOrigin: "100px 70px" }}
              >
                <ellipse cx="80" cy="65" rx="18" ry="12" fill="#fadadd" />
                <ellipse cx="120" cy="65" rx="18" ry="12" fill="#fadadd" />
                <circle cx="100" cy="65" r="8" fill="#e8728c" />
              </motion.g>
              {/* Sparkle inside */}
              {opened && (
                <g>
                  <circle cx="100" cy="120" r="6" fill="#fff3a0">
                    <animate attributeName="r" values="4;10;4" dur="1.2s" repeatCount="indefinite" />
                  </circle>
                </g>
              )}
            </svg>
          </button>
        </div>

        <AnimatePresence>
          {opened && (
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ delay: 0.6, duration: 0.8, type: "spring" }}
              className="mx-auto mt-8 max-w-md rounded-3xl bg-white/90 px-6 py-7 backdrop-blur"
              style={{ boxShadow: "var(--shadow-soft)" }}
            >
              <p className="text-base leading-relaxed text-foreground sm:text-lg">
                Yeh website aapka gift hai — fancy nahi, but dil se. Ek insaan
                ne socha, feel kiya, aur aapke liye banaya. Hope it made you
                smile, Avantika. 🌸
              </p>
            </motion.div>
          )}
        </AnimatePresence>

        {!opened && (
          <p className="mt-4 text-base text-foreground/60">tap the box ✨</p>
        )}
      </div>
    </section>
  );
}
