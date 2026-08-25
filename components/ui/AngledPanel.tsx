import type { ReactNode } from "react";

/**
 * Fuel's signature transition: a light panel rises over the pinned black hero,
 * its top edge cut on a slight diagonal so the seam sweeps across the screen
 * rather than landing flat. The wedge sits above the panel and is clipped to a
 * triangle whose hypotenuse runs bottom-left to top-right.
 */
export function AngledPanel({
  children,
  className = "",
  id,
  tone = "paper",
}: {
  children: ReactNode;
  className?: string;
  id?: string;
  /** Fuel alternates these panels light and dark as the page descends. */
  tone?: "paper" | "ink";
}) {
  const surface =
    tone === "ink" ? "bg-ink text-white" : "bg-paper text-ink";

  return (
    <section
      id={id}
      className={`relative z-30 ${surface} ${className}`}
      // Clipping the panel itself (rather than overlapping a wedge upward)
      // keeps the hero completely uncovered at rest — the diagonal only
      // appears as the panel scrolls up over it.
      style={{ clipPath: "polygon(0 5vw, 100% 0, 100% 100%, 0 100%)" }}
    >
      {children}
    </section>
  );
}
