import { useState } from "react";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import lakeView from "@/assets/gallery-lake-view.jpg";
import embrace from "@/assets/gallery-embrace.jpg";
import blessings from "@/assets/gallery-blessings.jpg";
import autumn from "@/assets/gallery-autumn.jpg";
import blossom from "@/assets/gallery-blossom.jpg";
import carRide from "@/assets/gallery-car-ride.jpg";
import london from "@/assets/gallery-london.jpg";
import skyline from "@/assets/gallery-skyline.jpg";
import festival from "@/assets/gallery-festival.jpg";
import picnic from "@/assets/gallery-picnic.jpg";
import park from "@/assets/gallery-park.jpg";
import river from "@/assets/gallery-river.jpg";
import winterLights from "@/assets/gallery-winter-lights.jpg";
import mirror from "@/assets/gallery-mirror.jpg";
import engagement from "@/assets/gallery-engagement.jpg";
import fireworks from "@/assets/gallery-fireworks.jpg";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { useIsMobile } from "@/hooks/use-mobile";
import HeartRise from "./HeartRise";
import SectionTitle from "./SectionTitle";

// The gallery photos. Add a photo here, then add its position to the column lists below.
const photos = [
  { src: lakeView, caption: "Among the hills and lakes", alt: "Yashi and Yashit smiling in a selfie with a lake and hills behind them" },
  { src: embrace, caption: "A quiet garden afternoon", alt: "Yashi seated in a garden chair with Yashit beside her" },
  { src: blessings, caption: "Seeking blessings", alt: "Yashi with folded mehendi-covered hands beside Yashit in front of a stone gateway" },
  { src: autumn, caption: "Golden autumn days", alt: "Yashi and Yashit together on a path covered in autumn leaves" },
  { src: blossom, caption: "Spring in full bloom", alt: "Yashi and Yashit sitting together under pink cherry blossom" },
  { src: carRide, caption: "A vintage ride", alt: "Yashi and Yashit in a vintage convertible against a pink sunset backdrop" },
  { src: london, caption: "A day in London", alt: "Yashi and Yashit in sunglasses taking a selfie in front of Big Ben" },
  { src: skyline, caption: "Above the city", alt: "Yashi and Yashit in a selfie high above a city skyline of glass towers" },
  { src: festival, caption: "Festive celebrations", alt: "Yashi in a pink saree and Yashit in a maroon kurta beside a Ganesh festival banner" },
  { src: picnic, caption: "An afternoon with a book", alt: "Yashi and Yashit reading a book on a white sheet scattered with petals" },
  { src: park, caption: "Laughter in the park", alt: "Yashi and Yashit laughing in a park of autumn leaves, a book in hand" },
  { src: river, caption: "By the river", alt: "Yashi and Yashit smiling at each other on the pebbled bank of a forest river" },
  { src: winterLights, caption: "Winter lights", alt: "Yashi and Yashit in winter caps in front of a tall tree of festive lights" },
  { src: mirror, caption: "A day to remember", alt: "Yashi in a blush saree and Yashit in a mint sherwani, reflected in a decorated mirror" },
  { src: engagement, caption: "With joy and blessings", alt: "Yashi in a blush saree and Yashit in a mint sherwani smiling in front of a floral backdrop" },
  { src: fireworks, caption: "Under the festive sky", alt: "Yashi and Yashit smiling in a selfie with fireworks in the night sky" },
];

// Photo order per column, so tall and wide photos stack to even heights.
const desktopColumns = [[3, 7, 0, 13, 11], [14, 9, 6, 12, 2, 15], [4, 1, 10, 5, 8]];
const mobileColumns = [[0, 1, 13, 9, 4, 7, 8, 15], [6, 10, 3, 11, 14, 5, 2, 12]];

const Gallery = () => {
  const [active, setActive] = useState<number | null>(null);
  // Hearts rise for as long as the gallery is on screen.
  const [inView, setInView] = useState(false);
  const move = (by: number) => setActive((i) => (i === null ? i : (i + by + photos.length) % photos.length));
  const photo = active === null ? null : photos[active];
  const columns = useIsMobile() ? mobileColumns : desktopColumns;

  return (
    <motion.section
      id="gallery"
      onViewportEnter={() => setInView(true)}
      onViewportLeave={() => setInView(false)}
      viewport={{ amount: 0.05 }}
      className="relative overflow-hidden bg-background py-20 md:py-28"
    >
      <HeartRise active={inView} />
      <div className="container">
        <SectionTitle
          eyebrow="Gallery"
          title="Moments of Love"
          subtitle="A glimpse into our journey, our smiles, and our forever."
        />

        <div className="mx-auto flex max-w-4xl gap-3 md:gap-5">
          {columns.map((column, c) => (
            <div key={c} className="flex flex-1 flex-col gap-3 md:gap-5">
              {column.map((i) => {
                const p = photos[i];
                return (
                  <motion.button
                    key={p.caption}
                    type="button"
                    onClick={() => setActive(i)}
                    aria-label={`View photo: ${p.caption}`}
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-40px" }}
                    transition={{ duration: 0.8, delay: c * 0.1 }}
                    className="group relative block w-full overflow-hidden rounded-md outline outline-1 outline-gold/40 transition-all duration-500 hover:shadow-gold-lg hover:outline-2 hover:outline-gold focus-visible:outline-2 focus-visible:outline-gold"
                  >
                    <img
                      src={p.src}
                      alt={p.alt}
                      loading="lazy"
                      className="w-full object-cover transition-transform duration-[1200ms] group-hover:scale-110"
                    />
                    <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-maroon-deep/95 to-transparent px-3 pb-3 pt-10 text-left font-serif text-base italic text-ivory transition-opacity duration-500 md:text-lg md:opacity-0 md:group-hover:opacity-100 md:group-focus-visible:opacity-100">
                      {p.caption}
                    </span>
                  </motion.button>
                );
              })}
            </div>
          ))}
        </div>
      </div>

      <Dialog open={photo !== null} onOpenChange={(open) => !open && setActive(null)}>
        <DialogContent className="max-h-[92svh] w-[94vw] max-w-3xl gap-3 border-gold bg-maroon-deep p-3 text-ivory sm:rounded-lg">
          {photo && (
            <>
              <img src={photo.src} alt={photo.alt} className="max-h-[72svh] w-full rounded object-contain" />
              <div className="flex items-center justify-between gap-3 px-1 pb-1">
                <button
                  type="button"
                  onClick={() => move(-1)}
                  aria-label="Previous photo"
                  className="rounded-full border border-gold/60 p-2 text-gold-light hover:bg-maroon"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <DialogTitle className="text-center font-serif text-xl font-normal italic text-gold-light">
                  {photo.caption}
                </DialogTitle>
                <button
                  type="button"
                  onClick={() => move(1)}
                  aria-label="Next photo"
                  className="rounded-full border border-gold/60 p-2 text-gold-light hover:bg-maroon"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </div>
              <DialogDescription className="sr-only">{photo.alt}</DialogDescription>
            </>
          )}
        </DialogContent>
      </Dialog>
    </motion.section>
  );
};

export default Gallery;
