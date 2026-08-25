import { marqueeLine } from "@/content/profile";
import { Marquee } from "@/components/ui/Marquee";

/**
 * Fuel's full-bleed 100px ticker, which sat between its archive and stats.
 * The archive is gone, so this stands on its own between the recognition and
 * index sections — it's the page's one moment of pure typographic noise, and
 * losing it would flatten the rhythm.
 */
export function MarqueeLine() {
  return (
    <section className="bg-paper text-ink relative z-30 py-10 lg:py-14">
      <Marquee durationSeconds={30}>
        <span className="display text-ink px-8 text-[clamp(2.5rem,7vw,var(--text-display-lg))] whitespace-nowrap">
          {marqueeLine}
        </span>
        <span
          aria-hidden="true"
          className="display text-ink/25 px-8 text-[clamp(2.5rem,7vw,var(--text-display-lg))] whitespace-nowrap"
        >
          {marqueeLine}
        </span>
      </Marquee>
    </section>
  );
}
