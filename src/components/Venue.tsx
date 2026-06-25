"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { WEDDING_INFO } from "@/lib/wedding-data";
import SectionDivider from "./SectionDivider";

export default function Venue() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="venue" ref={ref} className="relative px-6 py-20">
      <SectionDivider />
      <motion.div
        className="mx-auto mt-12 max-w-xl"
        initial={{ opacity: 0, y: 30 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      >
        <h2 className="mb-10 text-center font-display text-3xl font-semibold text-charcoal sm:text-4xl">
          Место проведения
        </h2>

        <div className="card-formal border-t-2 border-t-gold">
          <div className="space-y-6">
            <div>
              <p className="mb-2 font-body text-xs font-semibold uppercase tracking-[0.2em] text-gold">
                Адрес
              </p>
              <p className="font-body text-base leading-relaxed text-charcoal">
                {WEDDING_INFO.address}
              </p>
            </div>

            <div className="h-px bg-beige-deep" />

            <div>
              <p className="mb-2 font-body text-xs font-semibold uppercase tracking-[0.2em] text-gold">
                Время начала
              </p>
              <p className="font-display text-3xl font-medium text-charcoal">
                {WEDDING_INFO.time}
              </p>
            </div>

            <motion.a
              href={WEDDING_INFO.mapUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary w-full"
              whileHover={{ y: -1 }}
              whileTap={{ scale: 0.99 }}
            >
              <svg
                className="h-4 w-4"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={1.5}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                />
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                />
              </svg>
              Открыть в 2ГИС
            </motion.a>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
