import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { getTimeLeft } from "@/lib/countdown";
import { wedding } from "@/lib/wedding";
import { Diya, Mandala } from "./Ornaments";
import Reveal from "./Reveal";
import SectionTitle from "./SectionTitle";
import SparkleOverlay from "./SparkleOverlay";

const target = new Date(wedding.dateTime);

const CountdownTimer = () => {
  const [left, setLeft] = useState(() => getTimeLeft(target, new Date()));

  useEffect(() => {
    const timer = window.setInterval(() => setLeft(getTimeLeft(target, new Date())), 1000);
    return () => window.clearInterval(timer);
  }, []);

  const units = [
    { label: "Days", value: left.days },
    { label: "Hours", value: left.hours },
    { label: "Minutes", value: left.minutes },
    { label: "Seconds", value: left.seconds },
  ];

  return (
    <section id="countdown" className="relative overflow-hidden bg-maroon-deep py-20 md:py-28">
      <div aria-hidden className="absolute left-1/2 top-1/2 h-[34rem] w-[34rem] -translate-x-1/2 -translate-y-1/2 animate-glow-pulse rounded-full bg-gold/20 blur-3xl" />
      <Mandala className="absolute left-1/2 top-1/2 h-[46rem] w-[46rem] -translate-x-1/2 -translate-y-1/2 animate-spin-slower text-gold/20" />
      <SparkleOverlay count={30} />

      <div className="container relative">
        <SectionTitle
          tone="dark"
          title="Counting down to forever…"
          subtitle="Counting down to the most beautiful day of our lives."
        />

        <div
          role="timer"
          aria-label={`${left.days} days, ${left.hours} hours and ${left.minutes} minutes until the wedding`}
          className="mx-auto grid max-w-3xl grid-cols-4 gap-2 sm:gap-5"
        >
          {units.map((unit) => (
            <div
              key={unit.label}
              className="rounded-t-full border border-gold/50 bg-maroon/40 px-1 pb-4 pt-8 text-center shadow-gold backdrop-blur-sm sm:pb-6 sm:pt-12"
            >
              <div aria-hidden className="relative h-10 overflow-hidden sm:h-16 md:h-20">
                <AnimatePresence mode="popLayout" initial={false}>
                  <motion.span
                    key={unit.value}
                    initial={{ y: "70%", opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: "-70%", opacity: 0 }}
                    transition={{ duration: 0.45, ease: "easeOut" }}
                    className="text-gold-gradient absolute inset-0 flex items-center justify-center font-display text-3xl font-bold tabular-nums sm:text-5xl md:text-6xl"
                  >
                    {String(unit.value).padStart(2, "0")}
                  </motion.span>
                </AnimatePresence>
              </div>
              <p className="mt-2 text-[0.6rem] uppercase tracking-[0.2em] text-gold-light sm:text-xs sm:tracking-[0.3em]">
                {unit.label}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-14 flex items-end justify-center gap-8">
          {[0, 1, 2, 3, 4].map((i) => (
            <Diya key={i} className={i % 2 ? "translate-y-2" : ""} />
          ))}
        </div>
        <Reveal className="mt-6 text-center text-sm uppercase tracking-[0.3em] text-gold-light">{wedding.dateLabel}</Reveal>
      </div>
    </section>
  );
};

export default CountdownTimer;
