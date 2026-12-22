import { useEffect, useMemo, useState, type CSSProperties } from "react";
import { useIsMobile } from "@/hooks/use-mobile";
import { Flower } from "./Ornaments";

const flowerTones = ["text-maroon", "text-rosegold", "text-marigold"];

/** A one-time shower of petals and flowers over the whole screen, started when `active` turns true. `light` gives a gentler shower. */
const FlowerShower = ({ active, light = false }: { active: boolean; light?: boolean }) => {
  const isMobile = useIsMobile();
  const count = light ? (isMobile ? 30 : 55) : isMobile ? 80 : 150;
  const [show, setShow] = useState(false);

  useEffect(() => {
    if (!active) return;
    setShow(true);
    const timer = window.setTimeout(() => setShow(false), 12000);
    return () => window.clearTimeout(timer);
  }, [active]);

  const pieces = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => {
        const flower = i % 4 === 0;
        const size = flower ? 18 + Math.random() * 16 : 10 + Math.random() * 14;
        return {
          flower,
          tone: i % 4,
          style: {
            left: `${Math.random() * 100}%`,
            width: size,
            height: flower ? size : size * 1.25,
            animationDuration: `${3.5 + Math.random() * 4}s`,
            animationDelay: `${Math.random() * 4}s`,
            "--drift": `${(Math.random() * 2 - 1) * 180}px`,
          } as CSSProperties,
        };
      }),
    [count],
  );

  if (!show) return null;

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-30 overflow-hidden">
      {pieces.map((p, i) =>
        p.flower ? (
          <span key={i} className={`petal petal-once ${flowerTones[i % flowerTones.length]}`} style={p.style}>
            <Flower className="h-full w-full" />
          </span>
        ) : (
          <span key={i} className={`petal petal-once petal-${p.tone}`} style={p.style} />
        ),
      )}
    </div>
  );
};

export default FlowerShower;
