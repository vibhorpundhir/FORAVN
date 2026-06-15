import { motion } from "framer-motion";

const message =
  "Aapko pata ho ya na ho — but aap important hain. Bohot. Aaj ke din sirf itna kehna chahta hoon ki main bahut khush hoon ki aap hain. Happy Birthday, Avantika. 🤍";

export function Closing() {
  const words = message.split(" ");
  return (
    <section
      className="relative flex min-h-screen flex-col items-center justify-center px-6 py-20 text-center sm:py-24"
      style={{ background: "var(--gradient-closing)" }}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.6 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.2, type: "spring" }}
        className="heart-pulse"
      >
        <svg viewBox="0 0 24 24" className="h-24 w-24 sm:h-40 sm:w-40">
          <defs>
            <radialGradient id="heartGrad" cx="50%" cy="40%">
              <stop offset="0%" stopColor="#fff" />
              <stop offset="60%" stopColor="#ffb8cc" />
              <stop offset="100%" stopColor="#e8728c" />
            </radialGradient>
          </defs>
          <path
            d="M12 21s-7-4.5-9.5-9C1 8.5 3 5 6.5 5c2 0 3.5 1 5.5 3 2-2 3.5-3 5.5-3C21 5 23 8.5 21.5 12 19 16.5 12 21 12 21z"
            fill="url(#heartGrad)"
          />
        </svg>
      </motion.div>

      <p className="mt-10 max-w-xl text-base leading-relaxed text-white sm:text-xl">
        {words.map((w, i) => (
          <motion.span
            key={i}
            initial={{ opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 + i * 0.1, duration: 0.5 }}
            className="inline-block"
          >
            {w}&nbsp;
          </motion.span>
        ))}
      </p>

      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.4 + words.length * 0.1 + 0.4, duration: 1 }}
        className="font-display mt-8 text-3xl text-white/95 sm:text-4xl"
      >
        — Aapke liye, dil se.
      </motion.p>
    </section>
  );
}
