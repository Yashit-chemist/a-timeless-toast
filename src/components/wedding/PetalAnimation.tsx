import { useMemo, type CSSProperties } from "react";
import { useIsMobile } from "@/hooks/use-mobile";

/** Flower petals drifting down the whole screen. Hidden for visitors who prefer reduced motion. */
const PetalAnimation = () => {
  const isMobile = useIsMobile();
  const count = isMobile ? 11 : 20;
  const petals = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => {
        const size = 9 + Math.random() * 11;
        return {
          tone: i % 4,
          style: {
            left: `${Math.random() * 100}%`,
            width: size,
            height: size * 1.25,
            animationDuration: `${10 + Math.random() * 10}s`,
            animationDelay: `${-Math.random() * 20}s`,
            "--drift": `${(Math.random() * 2 - 1) * 140}px`,
          } as CSSProperties,
        };
      }),
    [count],
  );

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-30 overflow-hidden">
      {petals.map((p, i) => (
        <span key={i} className={`petal petal-${p.tone}`} style={p.style} />
      ))}
    </div>
  );
};

export default PetalAnimation;
