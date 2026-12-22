import { motion } from "framer-motion";
import { OrnamentDivider } from "./Ornaments";

type Props = { eyebrow?: string; title: string; subtitle?: string; tone?: "light" | "dark" };

const SectionTitle = ({ eyebrow, title, subtitle, tone = "light" }: Props) => {
  const dark = tone === "dark";
  return (
    <div className="mx-auto mb-12 max-w-2xl text-center md:mb-16">
      {eyebrow && (
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className={`mb-4 text-xs uppercase tracking-[0.35em] ${dark ? "text-gold-light" : "text-gold-deep"}`}
        >
          {eyebrow}
        </motion.p>
      )}
      <motion.h2
        aria-label={title}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        variants={{ hidden: {}, show: { transition: { staggerChildren: 0.09 } } }}
        className={`font-display text-3xl leading-tight md:text-5xl ${dark ? "text-gold" : "text-maroon"}`}
      >
        {title.split(" ").map((word, i) => (
          <span key={i} aria-hidden className="mr-[0.28em] inline-block overflow-hidden pb-1 align-bottom last:mr-0">
            <motion.span
              className="inline-block"
              variants={{ hidden: { y: "110%" }, show: { y: 0 } }}
              transition={{ duration: 0.8, ease: [0.2, 0.7, 0.2, 1] }}
            >
              {word}
            </motion.span>
          </span>
        ))}
      </motion.h2>
      <OrnamentDivider className="mt-6" />
      {subtitle && (
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className={`mt-6 font-serif text-xl italic md:text-2xl ${dark ? "text-ivory/90" : "text-muted-foreground"}`}
        >
          {subtitle}
        </motion.p>
      )}
    </div>
  );
};

export default SectionTitle;
