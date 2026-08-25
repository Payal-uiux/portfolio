import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/content/projects";
import { projectsPeriod } from "@/content/projects";

/**
 * Fuel's portfolio card, measured at 1440x900: a 16:9 backdrop (61.1% of the
 * viewport, 497px tall) with a smaller image floating at its centre, then a
 * caption row underneath — "(01)" left, title and subtitle centred, year right.
 *
 * The floating inner frame is doing real work here rather than being
 * decoration: it's where a mobile or desktop screen sits, so a UI shot reads
 * as a screen on a surface instead of a flat rectangle.
 */
export function ProjectCard({
  project,
  index,
}: {
  project: Project;
  index: number;
}) {
  const number = String(index + 1).padStart(2, "0");

  return (
    <Link href={`/work/${project.slug}`} className="group block">
      {/* Opaque, not a tint: these cards stack with position:sticky, so a
          translucent surface would let the card beneath show through. */}
      <div className="border-ink/10 relative aspect-video w-full overflow-hidden border bg-[#ecebe8]">
        {project.screen && project.backdrop ? (
          <>
            {/*
              Fuel layers its cards: a large soft surface fills the frame, and
              the actual artwork floats on top of it at around two-thirds
              width. The backdrop here is a heavily blurred derivative of the
              same screen, so each card's surface picks up that project's own
              palette instead of a generic grey.
            */}
            <Image
              src={project.backdrop}
              alt=""
              fill
              sizes="(min-width: 768px) 62vw, 100vw"
              className="scale-110 object-cover"
            />
            <div className="absolute inset-0 bg-white/10" />
            <div className="absolute inset-0 flex items-center justify-center p-[7%]">
              <Image
                src={project.screen}
                alt={`${project.title} — design screens`}
                width={1400}
                height={900}
                sizes="(min-width: 768px) 42vw, 80vw"
                className="max-h-full w-auto max-w-full object-contain drop-shadow-[0_26px_60px_rgba(0,0,0,0.32)] transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
              />
            </div>
          </>
        ) : (
          <>
            <div className="absolute inset-0 bg-[radial-gradient(120%_120%_at_30%_15%,rgba(0,0,0,0.05)_0%,transparent_60%)]" />
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="border-ink/16 relative aspect-[16/10] w-[49%] overflow-hidden border bg-white shadow-[0_18px_50px_-24px_rgba(0,0,0,0.45)] transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]">
                <div className="flex h-full flex-col items-center justify-center gap-2 px-4 text-center">
                  <span className="label text-ink/40">{project.shortTitle}</span>
                  <span className="label-sm text-ink/25">Screen pending</span>
                </div>
              </div>
            </div>
          </>
        )}
      </div>

      {/*
        Fuel's caption row is ~2.8% narrower than the image on each side — the
        artwork bleeds past it. A 3-column grid (not justify-between) keeps the
        title on the card's true centre; with justify-between the unequal side
        labels would shove it off-axis.
      */}
      <div className="label text-ink/50 mt-4 grid grid-cols-3 items-start gap-4 sm:px-10">
        <span>({number})</span>
        <span className="min-w-0 text-center">
          <span className="text-ink block truncate">{project.title}</span>
          <span className="mt-1 block truncate">{project.subtitle}</span>
        </span>
        <span className="text-right">{projectsPeriod.marker}</span>
      </div>
    </Link>
  );
}
