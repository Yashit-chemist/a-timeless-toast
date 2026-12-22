import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { coupleNames, navLinks } from "@/lib/wedding";
import { Flower } from "./Ornaments";

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-all duration-500 ${
        open
          ? "border-b border-gold/30 bg-maroon-deep/95 py-2 shadow-elegant backdrop-blur-md"
          : scrolled
          ? "border-b border-gold/30 bg-maroon-deep/75 py-2 shadow-elegant backdrop-blur-md"
          : "border-b border-transparent bg-transparent py-4"
      }`}
    >
      <nav aria-label="Main" className="container flex items-center justify-between">
        <a href="#home" onClick={() => setOpen(false)} className="flex items-center gap-2 text-gold-light">
          <Flower className="h-5 w-5 text-rosegold" />
          <span className="font-script text-3xl leading-none">{coupleNames}</span>
        </a>

        <ul className="hidden items-center gap-7 lg:flex">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="relative text-xs uppercase tracking-[0.22em] text-gold-light transition-colors after:absolute after:-bottom-1.5 after:left-0 after:h-px after:w-full after:origin-left after:scale-x-0 after:bg-gold after:transition-transform after:duration-300 hover:text-ivory hover:after:scale-x-100"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <button
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="rounded-full border border-gold/60 p-2 text-gold-light lg:hidden"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.ul
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.35 }}
            className="container overflow-hidden lg:hidden"
          >
            {navLinks.map((link, i) => (
              <motion.li
                key={link.href}
                initial={{ opacity: 0, x: -16 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.05 * i }}
                className="border-b border-gold/15 last:border-0"
              >
                <a
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="flex items-center gap-3 py-3.5 font-serif text-xl text-gold-light"
                >
                  <span className="h-1.5 w-1.5 rotate-45 bg-gold" />
                  {link.label}
                </a>
              </motion.li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Navbar;
