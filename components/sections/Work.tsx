import Image from "next/image";
import { portrait, profile } from "@/content/profile";
import { projects } from "@/content/projects";
import { Reveal } from "@/components/ui/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { WorkStack } from "@/components/ui/WorkStack";

/**
 * (02) Work, to Fuel's portfolio measurements at 1440x900:
 *   left column   "FX-25'" at 56px / -1.7px, from the gutter, sticky
 *   cards         19.4%-80.6% (61.1% wide), 16:9, stacked
 *   right         a small "See all" pill, sticky
 *
 * Fuel shows a few of seven projects and links out to the rest. All seven of
 * Payal's are here, so the right-hand pill states the count rather than
 * pretending there's more behind it.
 */
export function Work() {
  const count = String(projects.length).padStart(2, "0");

  return (
    <section id="work" className="bg-paper text-ink relative z-30">
      <div className="px-6 pt-24 pb-24 lg:pt-32 lg:pb-32">
        <Reveal>
          <SectionLabel
            index="02"
            name="Work"
            right={`© ${profile.portfolioYear}`}
          />
        </Reveal>

        <div className="mt-14 grid gap-10 sm:mt-20 md:grid-cols-12 md:gap-6">
          {/* Fuel centres both side columns vertically in the viewport rather
              than pinning them to the top — its sticky blocks are ~560px tall
              with the content centred inside. */}
          <div className="md:sticky md:top-0 md:col-span-2 md:flex md:h-[64vh] md:flex-col md:justify-center md:self-start">
            <Reveal>
              <p className="text-display-sm leading-[1] font-medium tracking-[-1.7px]">
                PK-{profile.portfolioYear.slice(2)}&rsquo;
              </p>
              <a
                href="#contact"
                className="text-body group border-ink/30 hover:border-ink mt-6 flex items-center justify-between border-b pb-3 tracking-[-0.5px] transition-colors duration-300"
              >
                Get in touch
                <span
                  aria-hidden="true"
                  className="border-ink/50 group-hover:border-ink size-2.5 border-t border-r transition-colors duration-300"
                />
              </a>
            </Reveal>
          </div>

          {/*
            The deck. Fuel pins each card with position:sticky and steps `top`
            by 40px per card (50, 90, 130...), so as you scroll each one parks
            just below the last and the stack fans out into a set of edges.
            No JS — the whole effect is sticky plus an incrementing offset.
          */}
          <WorkStack projects={projects} />

          {/* Fuel's counterpart is a white pill with a square photo thumbnail
              and "See all (07)" — not a bordered chip with a numeral. */}
          <div className="md:sticky md:top-0 md:col-start-11 md:col-end-13 md:flex md:h-[64vh] md:flex-col md:justify-center md:self-start">
            <Reveal>
              <div className="flex w-fit items-center gap-3 rounded-xl bg-white p-2 pr-5 shadow-lg shadow-black/10">
                <span className="relative block size-10 shrink-0 overflow-hidden rounded-lg bg-neutral-200">
                  {portrait.src ? (
                    <Image
                      src={portrait.src}
                      alt=""
                      fill
                      sizes="40px"
                      className="object-cover"
                    />
                  ) : null}
                </span>
                <span className="text-body tracking-[-0.5px] whitespace-nowrap">
                  See all ({count})
                </span>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
