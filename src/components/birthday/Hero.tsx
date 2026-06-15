import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import confetti from "canvas-confetti";

const title = "Happy Birthday, Avantika ✨";

export function Hero() {
  const [blown, setBlown] = useState(false);
  const [showPopup, setShowPopup] = useState(false);

  const handleBlow = () => {
    setBlown(true);
    setShowPopup(true);
    const isMobile = typeof window !== "undefined" && window.innerWidth < 640;
    const count = isMobile ? 70 : 120;
    const burst = (origin: { x: number; y: number }) =>
      confetti({
        particleCount: count,
        spread: 90,
        origin,
        colors: ["#e8728c", "#ffd9b8", "#e6d7f2", "#fadadd", "#fff8f0"],
        scalar: 1.1,
      });
    burst({ x: 0.5, y: 0.4 });
    setTimeout(() => burst({ x: 0.2, y: 0.5 }), 200);
    setTimeout(() => burst({ x: 0.8, y: 0.5 }), 400);
    setTimeout(() => setShowPopup(false), 4200);
  };

  return (
    <section className="relative flex min-h-screen flex-col items-center justify-center px-6 py-16 text-center sm:py-20">
      <motion.h1
        initial="hidden"
        animate="visible"
        variants={{ visible: { transition: { staggerChildren: 0.05 } } }}
        className="font-display text-4xl font-bold leading-tight sm:text-6xl md:text-7xl"
        style={{ color: "var(--color-rose-deep)" }}
      >
        {title.split("").map((ch, i) => (
          <motion.span
            key={i}
            variants={{
              hidden: { opacity: 0, y: 20 },
              visible: { opacity: 1, y: 0, transition: { duration: 0.4 } },
            }}
            className="inline-block"
          >
            {ch === " " ? "\u00A0" : ch}
          </motion.span>
        ))}
      </motion.h1>

      <motion.p
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 2.2, duration: 1 }}
        className="mt-8 max-w-md text-base leading-relaxed text-foreground/80 sm:text-lg"
      >
        Aaj ka din sirf aapka hai — aur main bas yahi chahta hoon ki aap sirf
        muskuraayein, kuch na sochein.
      </motion.p>

      {/* Cake */}
      <motion.div
        initial={{ opacity: 0, scale: 0.7 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 2.6, duration: 0.8, type: "spring" }}
        className="mt-12"
      >
        <svg viewBox="0 0 200 200" className="h-40 w-40 sm:h-56 sm:w-56" style={{ filter: "drop-shadow(0 10px 30px rgba(232,114,140,0.35))" }}>
          {/* Candle */}
          <rect x="95" y="40" width="10" height="30" rx="2" fill="#fff" />
          <rect x="95" y="40" width="10" height="30" rx="2" fill="url(#candleStripe)" opacity="0.4" />
          {/* Flame */}
          {!blown && (
            <g className="flame" style={{ transformOrigin: "100px 40px" }}>
              <ellipse cx="100" cy="32" rx="6" ry="11" fill="#ffb347" />
              <ellipse cx="100" cy="30" rx="3.5" ry="7" fill="#fff3a0" />
            </g>
          )}
          {!blown && (
            <circle cx="100" cy="30" r="14" fill="#ffb347" opacity="0.25">
              <animate attributeName="r" values="12;16;12" dur="1s" repeatCount="indefinite" />
            </circle>
          )}
          {blown && (
            <g>
              <path d="M100 40 Q 96 28 100 18" stroke="#aaa" strokeWidth="2" fill="none" opacity="0.6" />
              <path d="M100 40 Q 104 28 100 18" stroke="#bbb" strokeWidth="2" fill="none" opacity="0.4" />
            </g>
          )}
          {/* Top tier */}
          <rect x="60" y="75" width="80" height="35" rx="6" fill="#fadadd" />
          <path d="M60 80 Q 70 95 80 80 T 100 80 T 120 80 T 140 80 V 75 H 60 Z" fill="#e8728c" />
          {/* Middle */}
          <rect x="45" y="110" width="110" height="35" rx="6" fill="#ffd9b8" />
          <path d="M45 115 Q 60 132 75 115 T 105 115 T 135 115 T 155 115 V 110 H 45 Z" fill="#e8728c" />
          {/* Base */}
          <rect x="30" y="145" width="140" height="35" rx="6" fill="#e6d7f2" />
          {/* Sprinkles */}
          {[
            [55, 125, "#e8728c"],
            [85, 130, "#fff"],
            [115, 122, "#e8728c"],
            [140, 128, "#fff"],
            [70, 158, "#e8728c"],
            [100, 165, "#fff"],
            [130, 160, "#e8728c"],
          ].map(([x, y, c], i) => (
            <circle key={i} cx={x as number} cy={y as number} r="2.5" fill={c as string} />
          ))}
          <defs>
            <linearGradient id="candleStripe" x1="0" x2="1">
              <stop offset="0" stopColor="#e8728c" />
              <stop offset="1" stopColor="#fadadd" />
            </linearGradient>
          </defs>
        </svg>
      </motion.div>

      <motion.button
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 3.2, duration: 0.6 }}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={handleBlow}
        disabled={blown}
        className="mt-10 min-h-[52px] rounded-full px-8 py-4 text-base font-semibold text-white shadow-lg transition disabled:opacity-60"
        style={{
          background: "var(--gradient-closing)",
          boxShadow: "var(--shadow-soft)",
        }}
      >
        Phoonk maaroo 🎂
      </motion.button>

      <AnimatePresence>
        {showPopup && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: -10 }}
            transition={{ type: "spring", duration: 0.6 }}
            className="fixed left-1/2 top-1/2 z-50 w-[88%] max-w-sm -translate-x-1/2 -translate-y-1/2 rounded-3xl bg-white/95 px-7 py-8 text-center backdrop-blur"
            style={{ boxShadow: "var(--shadow-glow)" }}
          >
            <p className="font-display text-3xl" style={{ color: "var(--color-rose-deep)" }}>
              Wish aa gayi! ✨
            </p>
            <p className="mt-3 text-base leading-relaxed text-foreground/80">
              Aapki smile hi mera favourite part hai.
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
