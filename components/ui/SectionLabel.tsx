/**
 * Fuel's section marker, measured at 1440x900: a hairline rule, then a 12px
 * row carrying "(01)" at the left gutter, the section name at ~59% (column 8
 * of 12), and the copyright hard right. It's the device that makes the whole
 * page read as one system, so it lives here rather than being re-typed.
 */
export function SectionLabel({
  index,
  name,
  right,
  tone = "dark",
}: {
  index: string;
  name: string;
  /** Right-hand slot — Fuel puts its copyright here. */
  right?: string;
  /** "dark" = dark text on the paper panels, "light" = white on ink. */
  tone?: "dark" | "light";
}) {
  const text = tone === "dark" ? "text-ink/50" : "text-white/50";
  const rule = tone === "dark" ? "bg-ink/16" : "bg-white/16";

  return (
    <div>
      <div className={`h-px w-full ${rule}`} />
      <div className={`label mt-5 grid grid-cols-12 gap-4 ${text}`}>
        <span className="col-span-6 flex items-center gap-2">
          <span
            aria-hidden="true"
            className={`block size-[5px] ${tone === "dark" ? "bg-ink/40" : "bg-white/40"}`}
          />
          ({index})
        </span>
        <span className="col-span-4 md:col-start-8 md:col-end-11">({name})</span>
        {right ? (
          <span className="col-span-2 col-end-13 text-right">{right}</span>
        ) : null}
      </div>
    </div>
  );
}
