import { motion } from "framer-motion";

const wishes = [
  { e: "✨", t: "Zindagi mein woh sab mile jo tu deserve karti hai — aur tu bohot zyada deserve karti hai." },
  { e: "🌸", t: "Har subah teri aankhon mein ek nayi khushi ho." },
  { e: "💫", t: "Jo bhi sapne hain tere — woh sab haqeeqat banein, ek ek karke." },
  { e: "🎯", t: "Teri jo sharp mind hai, woh tujhe wahan le jaaye jahan tu belong karti hai — top pe." },
  { e: "🌙", t: "Aur jo log tujhe truly samjhte hain — woh hamesha tere saath rahein." },
  { e: "🤍", t: "Kabhi kisi cheez ki kami na ho — na sukoon ki, na khushi ki, na apnepan ki." },
];

export function Wishes() {
  return (
    <section className="relative px-6 py-24">
      <div className="mx-auto max-w-xl">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="font-display text-center text-4xl sm:text-5xl"
          style={{ color: "var(--color-rose-deep)" }}
        >
          Meri duaayein tere liye 🤍
        </motion.h2>

        <div className="mt-12 space-y-4">
          {wishes.map((w, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: i % 2 === 0 ? -40 : 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ delay: i * 0.15, duration: 0.7, type: "spring" }}
              className="flex items-start gap-4 rounded-2xl bg-white/70 px-5 py-4 backdrop-blur"
              style={{ boxShadow: "0 8px 24px -12px rgba(232,114,140,0.3)" }}
            >
              <span className="text-2xl">{w.e}</span>
              <p className="text-sm leading-relaxed text-foreground sm:text-base">{w.t}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
