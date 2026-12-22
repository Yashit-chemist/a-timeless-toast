import { useRef } from "react";
import { motion, useScroll } from "framer-motion";
import { Coffee, Gem, Heart, Users, Video } from "lucide-react";
import storyDate from "@/assets/story-first-date.jpg";
import storyMeeting from "@/assets/story-first-meeting.jpg";
import storyFamilies from "@/assets/story-families-meet.jpg";
import storyWedding from "@/assets/story-wedding-day.jpg";
import storyRoka from "@/assets/story-roka.jpg";
import { storyMoments } from "@/lib/wedding";
import { Mandala } from "./Ornaments";
import Reveal from "./Reveal";
import SectionTitle from "./SectionTitle";

const icons = { meeting: Video, date: Coffee, families: Users, roka: Gem, wedding: Heart };

// One picture per story moment. Swap a file here to change that moment's photo; remove a line to show no photo.
const photos: Partial<Record<keyof typeof icons, string>> = {
  meeting: storyMeeting,
  date: storyDate,
  families: storyFamilies,
  roka: storyRoka,
  wedding: storyWedding,
};

const OurStoryTimeline = () => {
  const ref = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 75%", "end 60%"] });

  return (
    <section id="story" className="relative overflow-hidden bg-royal-gradient py-20 text-ivory md:py-28">
      <Mandala className="absolute -right-40 -top-40 h-[32rem] w-[32rem] animate-spin-slower text-gold/20" />
      <Mandala className="absolute -bottom-48 -left-48 h-[36rem] w-[36rem] animate-spin-slower text-gold/15" />
      <div className="container relative">
        <SectionTitle
          tone="dark"
          eyebrow="Our Story"
          title="A Journey Written in the Stars"
          subtitle="Where traditions meet love, and memories become eternal."
        />

        <ol ref={ref} className="relative mx-auto max-w-3xl space-y-12 md:space-y-16">
          <span aria-hidden className="absolute bottom-0 left-5 top-0 w-px bg-gold/20 md:left-1/2" />
          <motion.span
            aria-hidden
            style={{ scaleY: scrollYProgress }}
            className="absolute bottom-0 left-5 top-0 w-px origin-top bg-gold md:left-1/2"
          />
          {storyMoments.map((moment, i) => {
            const id = moment.id as keyof typeof icons;
            const Icon = icons[id];
            const photo = photos[id];
            const left = i % 2 === 0;
            return (
              <li
                key={moment.id}
                className={`relative pl-16 md:w-1/2 md:pl-0 ${left ? "md:pr-14 md:text-right" : "md:ml-auto md:pl-14"}`}
              >
                <motion.span
                  aria-hidden
                  initial={{ opacity: 0.25, scale: 0.6 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true, margin: "-25% 0px" }}
                  transition={{ duration: 0.6 }}
                  className={`dot-glow absolute left-0 top-0 flex h-10 w-10 items-center justify-center rounded-full border border-gold bg-maroon-deep text-gold ${
                    left ? "md:-right-5 md:left-auto" : "md:-left-5"
                  }`}
                >
                  <Icon className="h-4 w-4" />
                </motion.span>
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-15% 0px" }}
                  transition={{ duration: 0.8 }}
                  className="group overflow-hidden rounded-lg border border-gold/30 bg-maroon-deep/50 backdrop-blur-sm"
                >
                  {photo && (
                    <div className="overflow-hidden border-b border-gold/30">
                      <img
                        src={photo}
                        alt={`${moment.title}, ${moment.date}`}
                        loading="lazy"
                        className="aspect-[16/10] w-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                    </div>
                  )}
                  <div className="p-6">
                    <Reveal delay={0.2} className="text-xs uppercase tracking-[0.3em] text-gold-light">{moment.date}</Reveal>
                    <Reveal as="h3" delay={0.35} className="mt-2 font-display text-xl text-gold md:text-2xl">{moment.title}</Reveal>
                    <Reveal delay={0.5} className="mt-3 font-serif text-xl italic text-ivory/90">“{moment.text}”</Reveal>
                  </div>
                </motion.div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
};

export default OurStoryTimeline;
