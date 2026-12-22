import { motion } from "framer-motion";
import { Calendar, Clock, Flame, Flower2, MapPin, Music, Sun, Wine } from "lucide-react";
import { weddingEvents, type EventId } from "@/lib/wedding";
import { Flower, Mandala } from "./Ornaments";
import Reveal from "./Reveal";
import SectionTitle from "./SectionTitle";

export const eventStyle: Record<EventId, { icon: typeof Sun; band: string; text: string }> = {
  tilak: { icon: Flower2, band: "bg-emerald", text: "text-ivory" },
  haldi: { icon: Sun, band: "bg-marigold", text: "text-maroon-deep" },
  sangeet: { icon: Music, band: "bg-royal", text: "text-ivory" },
  wedding: { icon: Flame, band: "bg-maroon", text: "text-ivory" },
  reception: { icon: Wine, band: "bg-rosegold", text: "text-maroon-deep" },
};

const WeddingEvents = () => (
  <section id="events" className="relative overflow-hidden bg-champagne py-20 md:py-28">
    <div aria-hidden className="bg-jali absolute inset-0 opacity-70" />
    <div className="container relative">
      <SectionTitle
        eyebrow="The Celebrations"
        title="Wedding Events"
        subtitle="Come celebrate love, tradition, music, colours, and togetherness."
      />

      <ul className="flex flex-wrap justify-center gap-x-8 gap-y-12">
        {weddingEvents.map((event, i) => {
          const { icon: Icon, band, text } = eventStyle[event.id];
          const details = [
            { icon: Calendar, label: "Date", value: event.date },
            { icon: Clock, label: "Time", value: event.time },
            { icon: MapPin, label: "Venue", value: event.venue },
          ];
          return (
            <motion.li
              key={event.id}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.8, delay: (i % 3) * 0.12 }}
              className="w-full max-w-[21rem]"
            >
              <article className="royal-card group h-full overflow-hidden rounded-b-lg rounded-t-[11rem] transition-all duration-500 hover:-translate-y-3 hover:shadow-gold-lg">
                <div className={`relative overflow-hidden px-6 pb-7 pt-14 text-center ${band} ${text}`}>
                  <Mandala className="absolute left-1/2 top-0 h-80 w-80 -translate-x-1/2 -translate-y-1/3 text-gold-light/40 transition-transform duration-[2000ms] group-hover:rotate-45" />
                  <span className="relative mx-auto flex h-16 w-16 items-center justify-center rounded-full border border-gold bg-maroon-deep text-gold shadow-gold transition-transform duration-500 group-hover:scale-110">
                    <Icon className="h-7 w-7" />
                  </span>
                  <Reveal as="h3" delay={0.3} className="relative mt-4 font-display text-2xl">{event.name}</Reveal>
                </div>
                <div className="relative px-6 pb-8 pt-6 text-center">
                  <Flower className="absolute -top-4 left-1/2 h-8 w-8 -translate-x-1/2 text-maroon" />
                  <Reveal delay={0.45} className="font-serif text-xl italic text-maroon">“{event.line}”</Reveal>
                  <Reveal as="dl" delay={0.6} className="mt-6 space-y-3 text-left text-sm">
                    {details.map((d) => (
                      <div key={d.label} className="flex items-start gap-3">
                        <d.icon aria-hidden className="mt-0.5 h-4 w-4 shrink-0 text-gold-deep" />
                        <dt className="w-24 shrink-0 text-xs uppercase tracking-[0.15em] text-muted-foreground">{d.label}</dt>
                        <dd className="font-normal text-foreground">{d.value}</dd>
                      </div>
                    ))}
                  </Reveal>
                </div>
              </article>
            </motion.li>
          );
        })}
      </ul>
    </div>
  </section>
);

export default WeddingEvents;
