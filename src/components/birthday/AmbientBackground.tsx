import { useEffect, useMemo, useState } from "react";

function rand(min: number, max: number) {
  return Math.random() * (max - min) + min;
}

function useIsMobile() {
  const [isMobile, setIsMobile] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(max-width: 640px)");
    const handler = () => setIsMobile(mq.matches);
    handler();
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);
  return isMobile;
}

function useReducedMotion() {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const handler = () => setReduced(mq.matches);
    handler();
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);
  return reduced;
}

export function AmbientBackground() {
  const isMobile = useIsMobile();
  const reduced = useReducedMotion();

  const petalCount = reduced ? 0 : isMobile ? 8 : 18;
  const sparkleCount = reduced ? 8 : isMobile ? 14 : 28;
  const heartCount = reduced ? 0 : isMobile ? 4 : 8;

  const petals = useMemo(
    () =>
      Array.from({ length: petalCount }).map((_, i) => ({
        id: i,
        left: rand(0, 100),
        delay: rand(0, 15),
        duration: rand(12, 22),
        size: rand(14, 26),
        hue: rand(340, 360),
      })),
    [petalCount]
  );

  const sparkles = useMemo(
    () =>
      Array.from({ length: sparkleCount }).map((_, i) => ({
        id: i,
        left: rand(0, 100),
        top: rand(0, 100),
        delay: rand(0, 4),
        duration: rand(2.5, 5),
        size: rand(2, 5),
      })),
    [sparkleCount]
  );

  const hearts = useMemo(
    () =>
      Array.from({ length: heartCount }).map((_, i) => ({
        id: i,
        left: rand(5, 95),
        delay: rand(0, 12),
        duration: rand(14, 24),
        size: rand(12, 20),
      })),
    [heartCount]
  );

  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      {petals.map((p) => (
        <svg
          key={`p-${p.id}`}
          className="petal absolute"
          style={{
            left: `${p.left}%`,
            top: 0,
            width: p.size,
            height: p.size,
            animationDelay: `-${p.delay}s`,
            animationDuration: `${p.duration}s`,
          }}
          viewBox="0 0 24 24"
        >
          <path
            d="M12 2 C 16 6, 18 12, 12 22 C 6 12, 8 6, 12 2 Z"
            fill={`hsl(${p.hue}, 70%, 80%)`}
            opacity="0.85"
          />
        </svg>
      ))}

      {sparkles.map((s) => (
        <div
          key={`s-${s.id}`}
          className="sparkle absolute rounded-full bg-white"
          style={{
            left: `${s.left}%`,
            top: `${s.top}%`,
            width: s.size,
            height: s.size,
            animationDelay: `${s.delay}s`,
            animationDuration: `${s.duration}s`,
            boxShadow: "0 0 8px #fff, 0 0 16px #fadadd",
          }}
        />
      ))}

      {hearts.map((h) => (
        <svg
          key={`h-${h.id}`}
          className="floating-heart absolute"
          style={{
            left: `${h.left}%`,
            bottom: 0,
            width: h.size,
            height: h.size,
            animationDelay: `-${h.delay}s`,
            animationDuration: `${h.duration}s`,
          }}
          viewBox="0 0 24 24"
        >
          <path
            d="M12 21s-7-4.5-9.5-9C1 8.5 3 5 6.5 5c2 0 3.5 1 5.5 3 2-2 3.5-3 5.5-3C21 5 23 8.5 21.5 12 19 16.5 12 21 12 21z"
            fill="#f8a5b8"
            opacity="0.7"
          />
        </svg>
      ))}
    </div>
  );
}
