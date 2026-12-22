import { useRef } from "react";
import { motion, useScroll, useTransform, type Variants } from "framer-motion";
import { CalendarHeart, MapPin } from "lucide-react";
import heroPalace from "@/assets/hero-palace.jpeg";
import { Button } from "@/components/ui/button";
import { venueLabel, wedding } from "@/lib/wedding";
import { DrawnBorder, Mandala } from "./Ornaments";
import SparkleOverlay from "./SparkleOverlay";

const item: Variants = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 1, ease: [0.2, 0.7, 0.2, 1] } },
};

/** `ready` turns true once the gates have opened, which starts the entrance animations. */
const HeroSection = ({ ready }: { ready: boolean }) => {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "22%"]);

  return (
    <section id="home" ref={ref} className="relative flex min-h-[100svh] items-center justify-center overflow-hidden bg-maroon-deep">
      <motion.img
        src={heroPalace}
        alt="A royal palace courtyard at dusk, lit with diyas and draped in flowers for the wedding"
        style={{ y }}
        initial={{ scale: 1.15 }}
        animate={{ scale: ready ? 1.04 : 1.15 }}
        transition={{ duration: 3, ease: "easeOut" }}
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-maroon-deep/70 via-maroon-deep/35 to-maroon-deep/90" />
      <Mandala className="absolute left-1/2 top-1/2 h-[130vmin] w-[130vmin] -translate-x-1/2 -translate-y-1/2 text-gold/10" />
      <SparkleOverlay count={40} />

      <motion.div
        variants={{ hidden: {}, show: { transition: { staggerChildren: 0.22, delayChildren: 0.2 } } }}
        initial="hidden"
        animate={ready ? "show" : "hidden"}
        className="relative z-10 mx-4 my-24 w-full max-w-3xl bg-maroon-deep/45 px-6 py-12 text-center backdrop-blur-[2px] md:px-14 md:py-16"
      >
        <DrawnBorder play={ready} className="text-gold" />
        <DrawnBorder play={ready} className="inset-2 text-gold/50" />

        <motion.p variants={item} className="text-xs uppercase tracking-[0.4em] text-gold-light">
          Together with their families
        </motion.p>

        <motion.h1 variants={item} className="relative mt-6 font-script text-gold-light">
          <SparkleOverlay count={18} className="-inset-6" />
          <span className="flex flex-col items-center gap-1 leading-[1.05] md:flex-row md:justify-center md:gap-6">
            <span className="px-2 text-7xl md:text-8xl lg:text-9xl">{wedding.bride}</span>
            <span className="text-5xl md:text-6xl">&amp;</span>
            <span className="px-2 text-7xl md:text-8xl lg:text-9xl">{wedding.groom}</span>
          </span>
        </motion.h1>

        <motion.p variants={item} className="mx-auto mt-6 max-w-xl font-serif text-2xl italic text-ivory md:text-3xl">
          “{wedding.tagline}”
        </motion.p>

        <motion.div
          variants={item}
          className="mt-8 flex flex-col items-center justify-center gap-3 text-sm uppercase tracking-[0.22em] text-gold-light md:flex-row md:gap-8"
        >
          <span className="flex items-center gap-2">
            <CalendarHeart className="h-4 w-4 text-gold" />
            {wedding.dateLabel}
          </span>
          <span className="hidden h-1.5 w-1.5 rotate-45 bg-gold md:block" />
          <span className="flex items-center gap-2">
            <MapPin className="h-4 w-4 text-gold" />
            {venueLabel}
          </span>
        </motion.div>

        <motion.div variants={item} className="mt-10 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center">
          <Button asChild variant="royal" size="xl">
            <a href="#events">View Events</a>
          </Button>
          <Button asChild variant="royalOutline" size="xl">
            <a href="#story">Our Story</a>
          </Button>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default HeroSection;
