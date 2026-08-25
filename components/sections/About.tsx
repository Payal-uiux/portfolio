import Image from "next/image";
import { about, approach, profile, tools } from "@/content/profile";
import { AngledPanel } from "@/components/ui/AngledPanel";
import { Marquee } from "@/components/ui/Marquee";
import { Reveal } from "@/components/ui/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { ToolMark } from "@/components/ui/ToolMark";

/**
 * (01) About, laid out to Fuel's measurements at 1440x900:
 *   section row   12px, "(01)" left / name at ~59% / copyright right
 *   lead          70px, full bleed 1.7%-98.3%, line-height 1.0, tracking -0.03em
 *   body rows     portrait at 1.7%-24.4%, labels at 40.3%, copy at 61.2%-90.4%
 *
 * Fuel stacks its three beats as vertical rows rather than side-by-side
 * columns, which is what lets the labels sit in their own column and the eye
 * run straight down them.
 */
export function About() {
  return (
    <AngledPanel id="about">
      {/* 24px gutter (1.7% at 1440) throughout, matching Fuel and the hero */}
      <div className="px-6 pt-[13vw] pb-20 sm:pt-[8vw] lg:pb-28">
        <Reveal>
          <SectionLabel
            index="01"
            name="About"
            right={`© ${profile.portfolioYear}`}
          />
        </Reveal>

        <Reveal delay={0.05}>
          <p className="mt-16 text-[clamp(2rem,4.9vw,var(--text-display-md))] leading-[1] font-medium tracking-[-0.03em] text-balance sm:mt-24">
            {about.lead}
          </p>
        </Reveal>

        <div className="mt-16 grid gap-10 sm:mt-24 md:grid-cols-12 md:gap-6">
          <Reveal className="md:col-span-3">
            <div className="relative aspect-[2/3] w-full overflow-hidden">
              <Image
                src="/images/about-payal.jpg"
                alt={`${profile.firstName} ${profile.lastName}`}
                fill
                sizes="(min-width: 768px) 23vw, 100vw"
                className="object-cover"
              />
            </div>
          </Reveal>

          <div className="flex flex-col gap-12 md:col-start-6 md:col-end-13 md:gap-14">
            <Reveal>
              <div className="grid grid-cols-6 gap-4">
                <div className="col-span-6 md:col-start-3 md:col-end-7">
                  {about.body.map((paragraph, i) => (
                    <p
                      key={i}
                      className="text-body text-ink/70 mt-4 max-w-[42ch] first:mt-0"
                    >
                      {paragraph}
                    </p>
                  ))}
                </div>
              </div>
            </Reveal>

            {approach.map((step, i) => (
              <Reveal key={step.key} delay={i * 0.06}>
                <div className="grid grid-cols-6 gap-4">
                  <p className="text-body text-ink/50 col-span-6 tracking-[-0.5px] md:col-span-2">
                    {step.key}
                  </p>
                  <div className="col-span-6 md:col-start-3 md:col-end-7">
                    <h3 className="text-body font-medium tracking-[-0.5px]">
                      {step.title}
                    </h3>
                    <p className="text-body text-ink/70 mt-2 max-w-[42ch]">
                      {step.body}
                    </p>
                    <ul className="mt-5 flex flex-wrap gap-x-2 gap-y-1.5">
                      {step.skills.map((skill) => (
                        <li
                          key={skill}
                          className="label border-ink/16 text-ink/60 border px-2 py-1.5"
                        >
                          {skill}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>

      <div className="border-ink/16 border-t py-10">
        <Marquee durationSeconds={34}>
          {tools.map((tool) => (
            <span key={tool.name} className="flex items-center gap-5 px-10">
              <ToolMark name={tool.mark} className="size-14 lg:size-16" />
              <span className="text-body text-ink/70 tracking-[-0.5px]">
                {tool.name}
              </span>
            </span>
          ))}
        </Marquee>
      </div>
    </AngledPanel>
  );
}
