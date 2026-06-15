import { motion } from "framer-motion";

export function Letter() {
  return (
    <section className="relative px-6 py-16 sm:py-24">
      <motion.div
        initial={{ opacity: 0, y: 40, rotate: -1 }}
        whileInView={{ opacity: 1, y: 0, rotate: -0.5 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 1.2 }}
        className="parchment mx-auto max-w-xl rounded-2xl px-6 py-10 sm:px-12 sm:py-14"
      >
        <p
          className="font-display text-lg leading-[1.8] sm:text-3xl sm:leading-[1.7]"
          style={{ color: "#5a3a2a" }}
        >
          Pata nahi kaise likhun yeh — but kuch log hote hain jo bina kuch
          kiye dil pe asar karte hain. Aap unhi mein se hain. Aapki jo energy
          hai, aapki jo baatein hain, aapki jo silly aur serious dono wali
          side hai — sab kuch yaad rehta hai mujhe. Lucknow ki woh tehzeeb
          jo aap mein hai — woh grace, woh sharpness — itne mein nahi milti.
          Aur aaj aapke birthday pe bas yahi kehna tha ki… aapki presence
          matter karti hai. Mere liye bhi, aur is duniya ke liye bhi.
        </p>
      </motion.div>
    </section>
  );
}
