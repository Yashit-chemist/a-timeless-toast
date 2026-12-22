import type { ReactNode } from "react";
import { motion } from "framer-motion";

type Tag = "p" | "h3" | "span" | "div" | "address" | "dl";
type Props = { as?: Tag; delay?: number; className?: string; children: ReactNode };

/** A quiet text entrance: the text fades in, rises a little and comes into focus the first time it is seen. */
const Reveal = ({ as = "p", delay = 0, className, children }: Props) => {
  const Element = motion[as] as typeof motion.p;
  return (
    <Element
      initial={{ opacity: 0, y: 14, filter: "blur(5px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, margin: "-30px" }}
      transition={{ duration: 0.9, delay, ease: [0.2, 0.7, 0.2, 1] }}
      className={className}
    >
      {children}
    </Element>
  );
};

export default Reveal;
