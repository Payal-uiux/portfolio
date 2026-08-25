import Image from "next/image";
import { capabilities, capabilitiesLead, profile } from "@/content/profile";
import { AngledPanel } from "@/components/ui/AngledPanel";
import { Reveal } from "@/components/ui/Reveal";
import { ScrollHighlight } from "@/components/ui/ScrollHighlight";
import { SectionLabel } from "@/components/ui/SectionLabel";

/**
 * (03) Capabilities, to Fuel's "Premium Services" measurements at 1440x900:
 *   surface   pure black — the first dark panel since the hero
 *   lead      70px / -2.1px, full bleed, filling in as it scrolls
 *   rows      195px numeral at 8.2%, image ~32-60%, 56px title at 65.3%
 *   spacing   380px between rows
 *
 * The 195px numerals are the section's whole point: they're the largest type
 * on the page after the hero, and they anchor each row against the huge
 * empty space Fuel leaves around them.
 */
export function Capabilities() {
  return (
    <AngledPanel id="capabilities" tone="ink">
      <div className="px-6 pt-[13vw] pb-24 sm:pt-[8vw] lg:pb-32">
        <Reveal>
          <SectionLabel
            index="03"
            name="Capabilities"
            right={`© ${profile.portfolioYear}`}
            tone="light"
          />
        </Reveal>

        <ScrollHighlight
          text={capabilitiesLead}
          className="mt-16 text-[clamp(2rem,4.9vw,var(--text-display-md))] leading-[1] font-medium tracking-[-0.03em] text-white sm:mt-24"
        />

        <Reveal>
          <a
            href="#work"
            className="text-body group mt-12 flex max-w-[22rem] items-center justify-between border-b border-white/40 pb-3 tracking-[-0.5px] text-white transition-colors duration-300 hover:border-white sm:mt-16"
          >
            Explore more
            <span
              aria-hidden="true"
              className="size-2.5 border-t border-r border-white/60 transition-colors duration-300 group-hover:border-white"
            />
          </a>
        </Reveal>

        <div className="mt-24 flex flex-col gap-20 sm:mt-32 lg:gap-[7.5rem]">
          {capabilities.map((item) => (
            <Reveal key={item.number}>
              <div className="grid items-center gap-8 md:grid-cols-12 md:gap-6">
                <p
                  aria-hidden="true"
                  className="text-[clamp(5rem,13.5vw,var(--text-display-xl))] leading-[1] font-medium tracking-[-0.04em] text-white md:col-start-2 md:col-end-5"
                >
                  {item.number}
                </p>

                <div className="relative aspect-[4/3] w-full overflow-hidden md:col-start-5 md:col-end-8">
                  <Image
                    src={item.image}
                    alt=""
                    fill
                    sizes="(min-width: 768px) 25vw, 100vw"
                    className="object-cover"
                  />
                </div>

                <div className="md:col-start-9 md:col-end-13">
                  <h3 className="text-display-sm leading-[1] font-medium tracking-[-1.7px] text-white">
                    {item.title}
                  </h3>
                  <p className="text-body mt-8 tracking-[-0.5px] text-white">
                    {item.label}
                  </p>
                  <p className="text-body mt-3 max-w-[38ch] text-white/60">
                    {item.body}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </AngledPanel>
  );
}
