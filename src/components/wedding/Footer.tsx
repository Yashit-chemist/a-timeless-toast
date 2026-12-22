import { coupleNames, navLinks, venueLabel, wedding } from "@/lib/wedding";
import { Flower, Mandala, OrnamentDivider } from "./Ornaments";
import Reveal from "./Reveal";
import SparkleOverlay from "./SparkleOverlay";

const flowers = [
  "left-[6%] top-10 h-8 w-8 text-rosegold",
  "right-[8%] top-16 h-10 w-10 text-maroon [animation-delay:-2s]",
  "left-[14%] bottom-12 h-6 w-6 text-marigold [animation-delay:-4s]",
  "right-[16%] bottom-20 h-7 w-7 text-blush [animation-delay:-1s]",
];

const Footer = () => (
  <footer className="relative overflow-hidden border-t border-gold/40 bg-maroon-deep py-16 text-center text-ivory">
    <Mandala className="absolute left-1/2 top-1/2 h-[40rem] w-[40rem] -translate-x-1/2 -translate-y-1/2 animate-spin-slower text-gold/15" />
    <SparkleOverlay count={26} />
    {flowers.map((cls) => (
      <span key={cls} aria-hidden className={`absolute animate-float ${cls}`}>
        <Flower className="h-full w-full" />
      </span>
    ))}

    <div className="container relative">
      <Reveal className="font-script text-5xl sm:text-6xl md:text-7xl">
        <span className="inline-block px-6 py-4 leading-[1.4] text-gold-gradient">{coupleNames}</span>
      </Reveal>
      <Reveal delay={0.2} className="mt-4 text-sm uppercase tracking-[0.3em] text-gold-light">
        {wedding.dateLabel} · {venueLabel}
      </Reveal>
      <OrnamentDivider className="mt-8" />
      <Reveal delay={0.35} className="mx-auto mt-8 max-w-lg font-serif text-2xl italic text-ivory/90">
        With blessings, joy, and endless love, we begin our forever.
      </Reveal>

      <nav aria-label="Footer" className="mt-10">
        <ul className="flex flex-wrap justify-center gap-x-6 gap-y-3">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a href={link.href} className="text-xs uppercase tracking-[0.22em] text-gold-light transition-colors hover:text-ivory">
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <Reveal className="mt-10 font-serif text-lg italic text-gold-light">Made with love for a celebration of forever.</Reveal>
      <p className="mt-2 text-xs text-ivory/70">
        © {new Date(wedding.dateTime).getFullYear()} {coupleNames}. All rights reserved.
      </p>
    </div>
  </footer>
);

export default Footer;
