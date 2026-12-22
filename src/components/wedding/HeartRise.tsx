import { useEffect, useMemo, useState, type CSSProperties } from "react";
import { Heart } from "lucide-react";
import { useIsMobile } from "@/hooks/use-mobile";

const tones = ["text-heart-red", "text-heart-pink"];

/** Small red and pink hearts rising gently from the bottom of the screen for as long as `active` is true. */
const HeartRise = ({ active }: { active: boolean }) => {
  const count = useIsMobile() ? 14 : 24;
  // Mounted the first time it is needed, then faded in and out.
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    if (active) setMounted(true);
  }, [active]);

  const hearts = useMemo(
    () =>
      Array.from({ length: count }, () => {
        const size = 10 + Math.random() * 14;
        return {
          left: `${Math.random() * 100}%`,
          width: size,
          height: size,
          animationDuration: `${10 + Math.random() * 6}s`,
          animationDelay: `${Math.random() * 14}s`,
          "--drift": `${(Math.random() * 2 - 1) * 90}px`,
        } as CSSProperties;
      }),
    [count],
  );

  if (!mounted) return null;

  return (
    <div
      aria-hidden
      data-testid="heart-rise"
      data-active={active}
      className={`pointer-events-none fixed inset-0 z-30 overflow-hidden transition-opacity duration-1000 ${active ? "opacity-100" : "opacity-0"}`}
    >
      {hearts.map((style, i) => (
        <span key={i} className={`heart ${tones[i % tones.length]}`} style={style}>
          <Heart className="h-full w-full" fill="currentColor" strokeWidth={0} />
        </span>
      ))}
    </div>
  );
};

export default HeartRise;
