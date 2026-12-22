import { motion } from "framer-motion";
import type { AmbientMusic } from "@/hooks/use-ambient-music";
import MusicControl from "./MusicControl";
import Reveal from "./Reveal";
import SectionTitle from "./SectionTitle";
import SparkleOverlay from "./SparkleOverlay";

const bulbs = ["text-gold-light", "text-blush", "text-marigold", "text-ivory"];
const orbs = [
  "left-[-6rem] top-10 bg-royal",
  "right-[-5rem] top-1/3 bg-emerald [animation-delay:-3s]",
  "left-1/4 bottom-[-6rem] bg-rosegold [animation-delay:-5s]",
  "right-1/4 top-[-5rem] bg-marigold [animation-delay:-7s]",
];

const CelebrationSection = ({ music }: { music: AmbientMusic }) => (
  <section id="celebration" className="relative overflow-hidden bg-maroon-deep py-24 md:py-32">
    {orbs.map((cls) => (
      <span key={cls} aria-hidden className={`absolute h-72 w-72 animate-orb rounded-full opacity-50 blur-3xl md:h-96 md:w-96 ${cls}`} />
    ))}
    <SparkleOverlay count={36} />

    {/* Festive string lights */}
    <div aria-hidden className="absolute inset-x-0 top-0 flex justify-around px-2">
      {Array.from({ length: 15 }, (_, i) => (
        <span
          key={i}
          className={`festive-bulb ${bulbs[i % bulbs.length]}`}
          style={{ animationDelay: `${i * 0.17}s`, marginTop: `${10 + Math.sin((i / 14) * Math.PI) * 26}px` }}
        />
      ))}
    </div>

    <div className="container relative text-center">
      <SectionTitle
        tone="dark"
        eyebrow="Sangeet Spirit"
        title="Let the celebrations begin!"
        subtitle="A royal celebration of love, laughter, and forever."
      />

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        <div aria-hidden className={`mx-auto mb-10 flex h-20 items-end justify-center gap-2 ${music.playing ? "eq-playing" : ""}`}>
          {Array.from({ length: 13 }, (_, i) => (
            <span key={i} className="eq-bar" style={{ animationDuration: `${0.55 + ((i * 7) % 5) * 0.14}s`, animationDelay: `${-i * 0.11}s` }} />
          ))}
        </div>
        <MusicControl music={music} />
        <Reveal delay={0.3} className="mt-5 text-sm text-ivory/80">Background music — pause it whenever you like.</Reveal>
      </motion.div>
    </div>
  </section>
);

export default CelebrationSection;
