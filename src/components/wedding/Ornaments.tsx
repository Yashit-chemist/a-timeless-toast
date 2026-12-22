import { motion } from "framer-motion";

/** Line-art mandala; tinted with the current text colour. */
export const Mandala = ({ className = "" }: { className?: string }) => {
  const rings = [
    { n: 8, r: 12, len: 16, w: 7 },
    { n: 16, r: 30, len: 15, w: 6 },
    { n: 24, r: 47, len: 17, w: 6 },
    { n: 32, r: 66, len: 20, w: 6.5 },
  ];
  return (
    <svg viewBox="-100 -100 200 200" fill="none" stroke="currentColor" strokeWidth="0.6" aria-hidden className={className}>
      {[10, 28, 45, 64, 88, 97].map((r) => (
        <circle key={r} r={r} />
      ))}
      {rings.map(({ n, r, len, w }) =>
        Array.from({ length: n }, (_, i) => (
          <path
            key={`${r}-${i}`}
            transform={`rotate(${(i * 360) / n})`}
            d={`M0 ${-r} C${w} ${-r - len * 0.4} ${w * 0.6} ${-r - len * 0.85} 0 ${-r - len} C${-w * 0.6} ${-r - len * 0.85} ${-w} ${-r - len * 0.4} 0 ${-r}Z`}
          />
        )),
      )}
      {Array.from({ length: 48 }, (_, i) => (
        <circle key={i} r="0.9" cx="0" cy="-92.5" fill="currentColor" stroke="none" transform={`rotate(${i * 7.5})`} />
      ))}
    </svg>
  );
};

/** Stylised flower; petals take the current text colour. */
export const Flower = ({ className = "" }: { className?: string }) => (
  <svg viewBox="-20 -20 40 40" aria-hidden className={className}>
    {Array.from({ length: 8 }, (_, i) => (
      <ellipse key={i} cx="0" cy="-10" rx="5" ry="9" fill="currentColor" opacity="0.9" transform={`rotate(${i * 45})`} />
    ))}
    <circle r="4.5" fill="hsl(var(--gold))" />
    <circle r="2" fill="hsl(var(--gold-light))" />
  </svg>
);

export const OrnamentDivider = ({ className = "" }: { className?: string }) => (
  <motion.div
    aria-hidden
    initial={{ opacity: 0, scaleX: 0.2 }}
    whileInView={{ opacity: 1, scaleX: 1 }}
    viewport={{ once: true }}
    transition={{ duration: 1, ease: "easeOut" }}
    className={`mx-auto flex w-56 items-center gap-3 text-gold ${className}`}
  >
    <span className="h-px flex-1 bg-gradient-to-r from-transparent to-gold" />
    <span className="h-1.5 w-1.5 rotate-45 bg-gold" />
    <Flower className="h-5 w-5 text-maroon" />
    <span className="h-1.5 w-1.5 rotate-45 bg-gold" />
    <span className="h-px flex-1 bg-gradient-to-l from-transparent to-gold" />
  </motion.div>
);

const edges = [
  { cls: "left-0 top-0 h-px w-full origin-left", axis: "scaleX" },
  { cls: "right-0 top-0 h-full w-px origin-top", axis: "scaleY" },
  { cls: "bottom-0 right-0 h-px w-full origin-right", axis: "scaleX" },
  { cls: "bottom-0 left-0 h-full w-px origin-bottom", axis: "scaleY" },
] as const;

/** A border that draws itself edge by edge. Pass `play` to control it, or leave it to start when scrolled into view. */
export const DrawnBorder = ({ className = "", play }: { className?: string; play?: boolean }) => (
  <motion.span
    aria-hidden
    initial="hidden"
    {...(play !== undefined ? { animate: play ? "show" : "hidden" } : { whileInView: "show", viewport: { once: true } })}
    variants={{ hidden: {}, show: { transition: { staggerChildren: 0.55 } } }}
    className={`pointer-events-none absolute inset-0 block ${className}`}
  >
    {edges.map((edge) => (
      <motion.span
        key={edge.cls}
        variants={{ hidden: { [edge.axis]: 0 }, show: { [edge.axis]: 1 } }}
        transition={{ duration: 0.6, ease: "easeInOut" }}
        className={`absolute bg-current ${edge.cls}`}
      />
    ))}
  </motion.span>
);

export const Diya = ({ className = "" }: { className?: string }) => (
  <span aria-hidden className={`inline-flex flex-col items-center ${className}`}>
    <span className="diya-flame" />
    <svg viewBox="0 0 40 16" className="-mt-0.5 w-9 text-gold">
      <path d="M1 2C6 15 34 15 39 2C30 7 10 7 1 2Z" fill="currentColor" />
    </svg>
  </span>
);

/** SVG clip path for Mughal-arch photo frames: style={{ clipPath: "url(#royal-arch)" }} */
export const ArchClipDefs = () => (
  <svg aria-hidden width="0" height="0" className="absolute">
    <defs>
      <clipPath id="royal-arch" clipPathUnits="objectBoundingBox">
        <path d="M0 1V0.4C0 0.24 0.2 0.2 0.34 0.12C0.43 0.07 0.48 0.03 0.5 0C0.52 0.03 0.57 0.07 0.66 0.12C0.8 0.2 1 0.24 1 0.4V1Z" />
      </clipPath>
    </defs>
  </svg>
);
