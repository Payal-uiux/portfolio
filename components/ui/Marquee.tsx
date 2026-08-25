"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

/**
 * Infinite horizontal ticker.
 *
 * The track holds two identical halves and translates by exactly -50%, so the
 * second half lands where the first began and the loop is seamless. The catch
 * is that each half must be at least as wide as the container — with only a
 * handful of items it isn't, and the tail of the loop shows as dead space.
 * So the children are repeated until one half overflows the container, and
 * that count is re-measured on resize.
 *
 * Animated in CSS rather than JS: this runs continuously, and keeping it off
 * the main thread avoids paying for it every frame.
 */
export function Marquee({
  children,
  durationSeconds = 32,
  className = "",
}: {
  children: ReactNode;
  durationSeconds?: number;
  className?: string;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const halfRef = useRef<HTMLDivElement>(null);
  const [repeat, setRepeat] = useState(2);

  useEffect(() => {
    const measure = () => {
      const container = containerRef.current;
      const half = halfRef.current;
      if (!container || !half) return;
      const single = half.scrollWidth / repeat;
      if (single <= 0) return;
      // one extra copy so the seam is always off-screen
      const needed = Math.max(2, Math.ceil(container.clientWidth / single) + 1);
      if (needed !== repeat) setRepeat(needed);
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [repeat]);

  const copies = Array.from({ length: repeat });

  return (
    <div
      ref={containerRef}
      className={`marquee-mask relative overflow-hidden ${className}`}
    >
      <div
        className="marquee-track flex w-max"
        style={{ animationDuration: `${durationSeconds}s` }}
      >
        <div ref={halfRef} className="flex shrink-0 items-center">
          {copies.map((_, i) => (
            <div key={i} className="flex shrink-0 items-center">
              {children}
            </div>
          ))}
        </div>
        <div aria-hidden="true" className="flex shrink-0 items-center">
          {copies.map((_, i) => (
            <div key={i} className="flex shrink-0 items-center">
              {children}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
