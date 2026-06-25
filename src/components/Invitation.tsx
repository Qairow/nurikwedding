"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import SectionDivider from "./SectionDivider";

export default function Invitation() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section ref={ref} className="relative px-6 py-20">
      <SectionDivider />
      <motion.div
        className="mx-auto mt-12 max-w-2xl text-center"
        initial={{ opacity: 0, y: 40 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      >
        <h2 className="mb-8 font-display text-3xl font-semibold text-charcoal sm:text-4xl">
          Дорогие друзья и близкие!
        </h2>
        <div className="space-y-5 font-body text-base leading-relaxed text-slate sm:text-lg">
          <p>
            С большой радостью приглашаем вас разделить с нами один из самых
            значимых дней в нашей жизни — день нашей свадьбы.
          </p>
          <p>
            Будем счастливы видеть вас среди гостей, разделить этот праздник
            и создать воспоминания, которые останутся с нами навсегда.
          </p>
          <p className="pt-2 font-display text-xl font-medium text-gold">
            С уважением и любовью,
            <br />
            Нұрканат и Дана
          </p>
        </div>
      </motion.div>
    </section>
  );
}
