import { motion } from "framer-motion";
import { useState } from "react";

const cards = [
  {
    emoji: "🌸",
    text: "Aap ek second mein sab hasaa deti hain aur ek second mein itna sochne par majboor kar deti hain — yeh quality bohot rare hai.",
    bg: "linear-gradient(135deg, #fadadd, #ffd9b8)",
  },
  {
    emoji: "💫",
    text: "Aapki baatein sunna hamesha feel hota hai jaise kuch naya discover ho raha ho — kabhi bore nahi hota.",
    bg: "linear-gradient(135deg, #e6d7f2, #fadadd)",
  },
  {
    emoji: "🧠",
    text: "Aap sab notice karti hain — sab kuch. Aur shayad isliye aapse kuch chhupaana possible hi nahi hota.",
    bg: "linear-gradient(135deg, #ffd9b8, #e6d7f2)",
  },
  {
    emoji: "🌙",
    text: "Aap bahar se jitni light-hearted lagti hain, andar se utni hi deep feel karti hain — aur woh depth bohot khaas hai.",
    bg: "linear-gradient(135deg, #fadadd, #e6d7f2)",
  },
];

function FlipCard({ emoji, text, bg, i }: { emoji: string; text: string; bg: string; i: number }) {
  const [flipped, setFlipped] = useState(false);
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ delay: i * 0.15, duration: 0.7, type: "spring" }}
      className="h-60 w-full cursor-pointer [perspective:1000px]"
      onClick={() => setFlipped((f) => !f)}
    >
      <motion.div
        animate={{ rotateY: flipped ? 180 : 0 }}
        transition={{ duration: 0.7 }}
        className="relative h-full w-full [transform-style:preserve-3d]"
      >
        <div
          className="absolute inset-0 flex flex-col items-center justify-center rounded-3xl p-6 text-center [backface-visibility:hidden]"
          style={{ background: bg, boxShadow: "var(--shadow-soft)" }}
        >
          <span className="text-6xl">{emoji}</span>
          <p className="mt-4 text-sm font-medium" style={{ color: "var(--color-ink)", opacity: 0.7 }}>
            tap karke padhein
          </p>
        </div>
        <div
          className="absolute inset-0 flex items-center justify-center rounded-3xl bg-white/90 p-6 text-center [transform:rotateY(180deg)] [backface-visibility:hidden]"
          style={{ boxShadow: "var(--shadow-soft)" }}
        >
          <p className="text-base leading-relaxed text-foreground">{text}</p>
        </div>
      </motion.div>
    </motion.div>
  );
}

export function Different() {
  return (
    <section className="relative px-6 py-16 sm:py-24">
      <div className="mx-auto max-w-2xl">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="font-display text-center text-2xl leading-snug sm:text-5xl"
          style={{ color: "var(--color-rose-deep)" }}
        >
          Kuch baatein jo main hamesha feel karta hoon…
        </motion.h2>

        <div className="mt-10 flex flex-col gap-5 sm:mt-12 sm:grid sm:grid-cols-2">
          {cards.map((c, i) => (
            <FlipCard key={i} {...c} i={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
