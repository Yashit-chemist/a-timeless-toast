import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import gateLeft from "@/assets/gate-left.jpeg";
import gateRight from "@/assets/gate-right.jpeg";
import heroPalace from "@/assets/hero-palace.jpeg";
import { coupleNames } from "@/lib/wedding";
import { Mandala } from "./Ornaments";
import SparkleOverlay from "./SparkleOverlay";

type Phase = "loading" | "closed" | "opening";
const NEXT: Record<Phase, { after: number; phase?: Phase }> = {
  loading: { after: 2800, phase: "closed" },
  closed: { after: 1500, phase: "opening" },
  opening: { after: 3300 },
};

/** Loading mandala, then the fort gates swing open to reveal the invitation. */
const OpeningGateAnimation = ({ onDone, musicPlaying }: { onDone: () => void; musicPlaying: boolean }) => {
  const [phase, setPhase] = useState<Phase>("loading");
  const [tapped, setTapped] = useState(false);
  // Browsers hold sound until the visitor touches the page, so the closed gate waits for a tap,
  // which starts the music and opens the doors together. Where sound already plays, it opens by itself.
  const waiting = phase === "closed" && !musicPlaying && !tapped;
  const opening = phase === "opening";

  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, []);

  useEffect(() => {
    if (waiting) return;
    const step = NEXT[phase];
    const after = phase === "closed" && tapped ? 250 : step.after;
    const timer = window.setTimeout(() => (step.phase ? setPhase(step.phase) : onDone()), after);
    return () => window.clearTimeout(timer);
  }, [phase, onDone, waiting, tapped]);

  const burst = useMemo(
    () =>
      Array.from({ length: 22 }, (_, i) => ({
        tone: i % 4,
        x: `${(Math.random() * 2 - 1) * 46}vw`,
        y: `${-12 + Math.random() * 60}vh`,
        rotate: (Math.random() * 2 - 1) * 540,
        size: 12 + Math.random() * 14,
        delay: 0.5 + Math.random() * 1.4,
      })),
    [],
  );

  const door = "absolute inset-y-0 w-1/2 bg-cover shadow-[inset_0_0_80px_hsl(var(--maroon-deep))]";

  return (
    <motion.div
      role="dialog"
      aria-label="Opening the gates to the celebration"
      onClick={() => setTapped(true)}
      className="fixed inset-0 z-[100] overflow-hidden bg-maroon-deep"
      exit={{ opacity: 0, scale: 1.25 }}
      transition={{ duration: 1.1, ease: "easeInOut" }}
    >
      {/* The palace and its golden light, glimpsed through the opening gate */}
      <div aria-hidden className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: `url(${heroPalace})` }} />
      <motion.div
        aria-hidden
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at center, hsl(var(--ivory)) 0%, hsl(var(--gold-light) / 0.95) 16%, hsl(var(--gold) / 0.75) 34%, hsl(var(--maroon) / 0.5) 62%, hsl(var(--maroon-deep) / 0.6) 100%)",
        }}
        initial={{ opacity: 1, scale: 1 }}
        animate={opening ? { opacity: [1, 1, 0.45], scale: 1.5 } : { opacity: 1, scale: 1 }}
        transition={{ duration: 3.2, ease: "easeOut" }}
      />

      {/* The gate */}
      <div aria-hidden className="absolute inset-0" style={{ perspective: "1800px" }}>
        <motion.div
          className={`${door} left-0 border-r border-gold/60`}
          style={{ backgroundImage: `url(${gateLeft})`, backgroundPosition: "right center", transformOrigin: "left center" }}
          animate={{ rotateY: opening ? 96 : 0 }}
          transition={{ duration: 3, ease: [0.65, 0, 0.2, 1] }}
        />
        <motion.div
          className={`${door} right-0 border-l border-gold/60`}
          style={{ backgroundImage: `url(${gateRight})`, backgroundPosition: "left center", transformOrigin: "right center" }}
          animate={{ rotateY: opening ? -96 : 0 }}
          transition={{ duration: 3, ease: [0.65, 0, 0.2, 1] }}
        />
      </div>

      {/* Petals flowing out as the gates open */}
      {opening &&
        burst.map((p, i) => (
          <motion.span
            key={i}
            aria-hidden
            className={`petal-${p.tone} absolute left-1/2 top-1/2 rounded-[100%_0_100%_0]`}
            style={{ width: p.size, height: p.size * 1.25 }}
            initial={{ x: 0, y: 0, opacity: 0, scale: 0.3, rotate: 0 }}
            animate={{ x: p.x, y: p.y, opacity: [0, 1, 1, 0], scale: 1.2, rotate: p.rotate }}
            transition={{ duration: 2.6, delay: p.delay, ease: "easeOut" }}
          />
        ))}

      {/* Invitation plaque on the closed gate */}
      <AnimatePresence>
        {phase === "closed" && (
          <motion.div
            className="absolute inset-x-4 top-[14%] mx-auto max-w-md rounded-sm border border-gold bg-maroon-deep/90 px-6 py-5 text-center shadow-gold backdrop-blur-sm"
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.7 }}
          >
            <p className="font-script text-4xl text-gold-light">{coupleNames}</p>
            <p className="mt-2 font-serif text-lg italic text-ivory">The doors of our celebration open for you.</p>
            {waiting && (
              <motion.button
                type="button"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1, scale: [1, 1.06, 1] }}
                transition={{ opacity: { duration: 0.6, delay: 0.5 }, scale: { duration: 1.8, repeat: Infinity, delay: 0.5 } }}
                className="mt-5 rounded-full bg-gold-gradient px-7 py-3 text-xs font-medium uppercase tracking-[0.25em] text-maroon-deep shadow-gold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ivory"
              >
                Tap to open
              </motion.button>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Loading screen */}
      <AnimatePresence>
        {phase === "loading" && (
          <motion.div
            className="absolute inset-0 flex flex-col items-center justify-center bg-royal-gradient px-6 text-center"
            exit={{ opacity: 0 }}
            transition={{ duration: 0.9 }}
          >
            <SparkleOverlay count={36} />
            <motion.div
              initial={{ opacity: 0, scale: 0.6 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1.4, ease: "easeOut" }}
              className="relative"
            >
              <Mandala className="h-56 w-56 animate-spin-slow text-gold md:h-72 md:w-72" />
              <span className="absolute inset-0 flex items-center justify-center font-script text-5xl text-gold-light">
                Y &amp; Y
              </span>
            </motion.div>
            <motion.p
              role="status"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.5 }}
              className="mt-10 font-display text-lg tracking-[0.12em] text-gold md:text-2xl"
            >
              A Royal Celebration Awaits…
            </motion.p>
          </motion.div>
        )}
      </AnimatePresence>

      <button
        type="button"
        onClick={onDone}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 rounded-full border border-gold/70 bg-maroon-deep/80 px-5 py-2 text-xs uppercase tracking-[0.25em] text-gold-light backdrop-blur-sm hover:bg-maroon focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
      >
        Skip intro
      </button>
    </motion.div>
  );
};

export default OpeningGateAnimation;
