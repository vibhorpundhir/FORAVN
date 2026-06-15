import { motion } from "framer-motion";

export function Letter() {
  return (
    <section className="relative px-6 py-24">
      <motion.div
        initial={{ opacity: 0, y: 40, rotate: -1 }}
        whileInView={{ opacity: 1, y: 0, rotate: -0.5 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 1.2 }}
        className="parchment mx-auto max-w-xl rounded-2xl px-8 py-12 sm:px-12 sm:py-14"
      >
        <p
          className="font-display text-2xl leading-[1.7] sm:text-3xl sm:leading-[1.7]"
          style={{ color: "#5a3a2a" }}
        >
          Pata nahi kaise likhunn yeh — but kuch log hote hain jo bina kuch
          kiye dil pe asar karte hain. Tu unhi mein se hai. Teri jo energy
          hai, teri jo baatein hain, teri jo silly aur serious dono wali side
          hai — sab kuch yaad rehta hai mujhe. Lucknow ki woh tehzeeb jo tujh
          mein hai — woh grace, woh sharpness — itne mein nahi milti. Aur aaj
          tere birthday pe bas yahi kehna tha ki… teri presence matter karti
          hai. Mere liye bhi, aur is duniya ke liye bhi.
        </p>
      </motion.div>
    </section>
  );
}
