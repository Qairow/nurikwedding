"use client";

import { motion, useInView } from "framer-motion";
import Image from "next/image";
import { useRef } from "react";
import { GALLERY_IMAGES } from "@/lib/wedding-data";
import SectionDivider from "./SectionDivider";

export default function Gallery() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });

  if (GALLERY_IMAGES.length === 0) {
    return null;
  }

  return (
    <section ref={ref} className="relative px-6 py-20">
      <SectionDivider />
      <motion.div
        className="mx-auto mt-12 max-w-4xl"
        initial={{ opacity: 0, y: 40 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.7 }}
      >
        <h2 className="mb-10 text-center font-display text-3xl font-semibold text-charcoal sm:text-4xl">
          Наши моменты
        </h2>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4">
          {GALLERY_IMAGES.map((src, i) => (
            <motion.div
              key={src}
              className="relative aspect-square overflow-hidden border border-beige-deep"
              initial={{ opacity: 0, scale: 0.85 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ delay: i * 0.08, duration: 0.5 }}
            >
              <Image
                src={`/images/${src}`}
                alt={`Фото ${i + 1}`}
                fill
                className="object-cover"
                sizes="(max-width: 640px) 50vw, 33vw"
              />
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
