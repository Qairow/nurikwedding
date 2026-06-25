"use client";

import { motion } from "framer-motion";
import { WEDDING_INFO } from "@/lib/wedding-data";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.12, delayChildren: 0.15 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] },
  },
};

export default function Hero() {
  return (
    <section className="relative flex min-h-screen flex-col items-center justify-center px-6 py-24 text-center">
      <motion.div
        className="relative z-10 max-w-3xl"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <motion.p
          variants={itemVariants}
          className="mb-6 font-body text-xs font-medium uppercase tracking-[0.35em] text-slate"
        >
          Приглашение на свадьбу
        </motion.p>

        <motion.h1
          variants={itemVariants}
          className="font-display text-5xl font-semibold leading-tight tracking-wide text-charcoal sm:text-6xl md:text-7xl"
        >
          {WEDDING_INFO.groom}
          <span className="mx-4 inline-block font-light text-gold sm:mx-6">
            &
          </span>
          {WEDDING_INFO.bride}
        </motion.h1>

        <motion.div variants={itemVariants} className="my-8 flex justify-center">
          <div className="section-divider max-w-[200px]">
            <span className="text-gold text-xs">✦</span>
          </div>
        </motion.div>

        <motion.div
          variants={itemVariants}
          className="flex flex-col items-center gap-2"
        >
          <p className="font-display text-2xl font-medium text-charcoal sm:text-3xl">
            {WEDDING_INFO.date}
          </p>
          <p className="font-body text-base tracking-wide text-slate">
            Начало торжества в {WEDDING_INFO.time}
          </p>
        </motion.div>

        <motion.div variants={itemVariants} className="mt-12 flex justify-center">
          <motion.a
            href="#venue"
            className="btn-primary"
            whileHover={{ y: -1 }}
            whileTap={{ scale: 0.99 }}
          >
            Место проведения
          </motion.a>
        </motion.div>
      </motion.div>

      <motion.div
        className="absolute bottom-10 left-1/2 -translate-x-1/2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 0.8 }}
      >
        <motion.div
          className="h-8 w-px bg-beige-deep"
          animate={{ scaleY: [0.6, 1, 0.6], opacity: [0.4, 0.8, 0.4] }}
          transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
        />
      </motion.div>
    </section>
  );
}
