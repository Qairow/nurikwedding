"use client";

import { motion, useInView } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { WEDDING_DATE } from "@/lib/wedding-data";
import SectionDivider from "./SectionDivider";

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

const PLACEHOLDER: TimeLeft = { days: 0, hours: 0, minutes: 0, seconds: 0 };

function calculateTimeLeft(): TimeLeft {
  const diff = WEDDING_DATE.getTime() - Date.now();

  if (diff <= 0) {
    return PLACEHOLDER;
  }

  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}

const UNITS: { key: keyof TimeLeft; label: string }[] = [
  { key: "days", label: "дней" },
  { key: "hours", label: "часов" },
  { key: "minutes", label: "минут" },
  { key: "seconds", label: "секунд" },
];

export default function Countdown() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });
  const [isMounted, setIsMounted] = useState(false);
  const [timeLeft, setTimeLeft] = useState<TimeLeft>(PLACEHOLDER);

  useEffect(() => {
    setIsMounted(true);
    setTimeLeft(calculateTimeLeft());

    const timer = setInterval(() => setTimeLeft(calculateTimeLeft()), 1000);
    return () => clearInterval(timer);
  }, []);

  const display = isMounted ? timeLeft : PLACEHOLDER;

  return (
    <section ref={ref} className="relative px-6 py-20">
      <SectionDivider />
      <motion.div
        className="mx-auto mt-12 max-w-3xl text-center"
        initial={{ opacity: 0, y: 30 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      >
        <h2 className="mb-12 font-display text-3xl font-semibold text-charcoal sm:text-4xl">
          До торжества осталось
        </h2>

        <div className="grid grid-cols-2 gap-4 sm:grid-cols-4 sm:gap-5">
          {UNITS.map(({ key, label }, i) => (
            <motion.div
              key={key}
              className="card-formal border-t-2 border-t-gold"
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.08, duration: 0.5 }}
            >
              <p className="font-display text-4xl font-semibold text-gold sm:text-5xl">
                {String(display[key]).padStart(2, "0")}
              </p>
              <p className="mt-2 font-body text-xs uppercase tracking-[0.15em] text-slate">
                {label}
              </p>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
