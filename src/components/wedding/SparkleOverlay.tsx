import { useMemo } from "react";

/** Twinkling golden particles filling the nearest positioned parent. */
const SparkleOverlay = ({ count = 24, className = "" }: { count?: number; className?: string }) => {
  const sparkles = useMemo(
    () =>
      Array.from({ length: count }, () => {
        const size = 2 + Math.random() * 4;
        return {
          left: `${Math.random() * 100}%`,
          top: `${Math.random() * 100}%`,
          width: size,
          height: size,
          animationDuration: `${2 + Math.random() * 3}s`,
          animationDelay: `${Math.random() * 5}s`,
        };
      }),
    [count],
  );

  return (
    <div aria-hidden className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}>
      {sparkles.map((style, i) => (
        <span key={i} className="sparkle" style={style} />
      ))}
    </div>
  );
};

export default SparkleOverlay;
