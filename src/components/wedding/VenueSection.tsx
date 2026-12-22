import { motion, useReducedMotion } from "framer-motion";
import { MapPin, Navigation } from "lucide-react";
import venuePoster from "@/assets/venue-resort-trimmed-poster.jpg";
import venueVideo from "@/assets/venue-resort-trimmed.mp4";
import { Button } from "@/components/ui/button";
import { venueLabel, wedding } from "@/lib/wedding";
import Reveal from "./Reveal";
import SectionTitle from "./SectionTitle";

const query = encodeURIComponent(wedding.mapQuery);

const VenueSection = () => {
  const reducedMotion = useReducedMotion() === true;

  return (
  <section id="venue" className="relative overflow-hidden bg-background py-20 md:py-28">
    <div aria-hidden className="bg-jali absolute inset-0 opacity-50" />
    <div className="container relative">
      <SectionTitle eyebrow="The Venue" title={wedding.venueName} subtitle={`${wedding.city} · Where our forever begins`} />

      <div className="mx-auto grid max-w-5xl items-center gap-12 md:grid-cols-2 md:gap-14">
        <motion.div
          initial={{ opacity: 0, x: -70 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 1 }}
          className="mx-auto w-full max-w-md"
        >
          {/* Gold frame around the resort's own video, always muted */}
          <div className="rounded-lg bg-gold-gradient p-1.5 shadow-gold-lg">
            <div className="rounded-md bg-card p-1.5">
              <video
                src={venueVideo}
                poster={venuePoster}
                muted
                loop
                playsInline
                autoPlay={!reducedMotion}
                controls={reducedMotion}
                preload="metadata"
                aria-label={`A short film of ${venueLabel}: its gardens, pool, rooms and wedding hall`}
                className="block aspect-square w-full rounded object-cover"
              />
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 70 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 1 }}
          className="text-center md:text-left"
        >
          <Reveal delay={0.3} className="font-serif text-2xl italic leading-relaxed text-maroon">
            “Join us at the beautiful {wedding.venueName} as we begin our forever surrounded by love, blessings, and celebration.”
          </Reveal>
          <Reveal as="address" delay={0.5} className="mt-6 flex items-start justify-center gap-3 not-italic text-foreground md:justify-start">
            <MapPin aria-hidden className="mt-1 h-5 w-5 shrink-0 text-gold-deep" />
            <span className="text-left font-normal">{wedding.address}</span>
          </Reveal>

          <div className="royal-card mt-8 overflow-hidden rounded-md">
            <iframe
              title={`Map showing ${venueLabel}`}
              src={`https://www.google.com/maps?q=${query}&output=embed`}
              width="600"
              height="224"
              referrerPolicy="no-referrer-when-downgrade"
              className="block h-56 w-full border-0"
            />
          </div>

          <Button asChild variant="royal" size="xl" className="mt-8">
            <a href={`https://www.google.com/maps/dir/?api=1&destination=${query}`} target="_blank" rel="noopener noreferrer">
              <Navigation />
              Get Directions
            </a>
          </Button>
        </motion.div>
      </div>
    </div>
  </section>
  );
};

export default VenueSection;
