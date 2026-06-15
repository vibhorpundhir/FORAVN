import { motion } from "framer-motion";

const wishes = [
  { e: "✨", t: "Zindagi mein woh sab mile jo aap deserve karti hain — aur aap bohot zyada deserve karti hain." },
  { e: "🌸", t: "Har subah aapki aankhon mein ek nayi khushi ho." },
  { e: "💫", t: "Jo bhi sapne hain aapke — woh sab haqeeqat banein, ek ek karke." },
  { e: "🎯", t: "Aapki jo sharp mind hai, woh aapko wahan le jaaye jahan aap belong karti hain — top pe." },
  { e: "🌙", t: "Aur jo log aapko truly samajhte hain — woh hamesha aapke saath rahein." },
  { e: "🤍", t: "Kabhi kisi cheez ki kami na ho — na sukoon ki, na khushi ki, na apnepan ki." },
];

export function Wishes() {
  return (
    <section className="relative px-6 py-16 sm:py-24">
      <div className="mx-auto max-w-xl">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="font-display text-center text-2xl leading-snug sm:text-5xl"
          style={{ color: "var(--color-rose-deep)" }}
        >
          Meri duaayein aapke liye 🤍
        </motion.h2>

        <div className="mt-10 space-y-4 sm:mt-12">
          {wishes.map((w, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: i % 2 === 0 ? -30 : 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ delay: i * 0.12, duration: 0.6, type: "spring" }}
              className="flex items-start gap-4 rounded-2xl bg-white/70 px-5 py-4 backdrop-blur"
              style={{ boxShadow: "0 8px 24px -12px rgba(232,114,140,0.3)" }}
            >
              <span className="text-2xl">{w.e}</span>
              <p className="text-base leading-relaxed text-foreground">{w.t}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
