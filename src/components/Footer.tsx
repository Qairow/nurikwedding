"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { WEDDING_INFO } from "@/lib/wedding-data";
import SectionDivider from "./SectionDivider";

export default function Footer() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  return (
    <footer ref={ref} className="relative px-6 py-16">
      <SectionDivider />
      <motion.div
        className="mx-auto mt-10 max-w-xl text-center"
        initial={{ opacity: 0 }}
        animate={isInView ? { opacity: 1 } : {}}
        transition={{ duration: 0.8 }}
      >
        <p className="font-display text-2xl font-medium text-charcoal">
          {WEDDING_INFO.groom}{" "}
          <span className="text-gold">&</span> {WEDDING_INFO.bride}
        </p>
        <p className="mt-4 font-body text-xs uppercase tracking-[0.25em] text-slate">
          23 августа 2026
        </p>
      </motion.div>
    </footer>
  );
}
