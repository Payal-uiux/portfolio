import { indexStats, info, profile } from "@/content/profile";
import { Reveal } from "@/components/ui/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";

/**
 * (07) Index and (08) Info.
 *
 * Fuel's stats block runs 2.06M / 160K / 750+ / 257+ at 100px in a 2x2 grid.
 * The type treatment is reproduced exactly; the numbers are not. Payal has no
 * traction to report, so these count only what can be checked — projects,
 * platforms, months, certifications. Inventing reach on a junior portfolio is
 * both dishonest and trivially caught in an interview.
 *
 * (08) replaces Fuel's FAQ with the details a recruiter looks for first.
 */
export function IndexStats() {
  return (
    <section id="index" className="bg-paper text-ink relative z-30">
      <div className="px-6 pt-24 pb-24 lg:pt-32 lg:pb-32">
        <Reveal>
          <SectionLabel
            index="07"
            name="Index"
            right={`© ${profile.portfolioYear}`}
          />
        </Reveal>

        <div className="mt-14 grid gap-x-6 gap-y-14 sm:mt-20 md:grid-cols-2 lg:gap-y-20">
          {indexStats.map((stat, i) => (
            <Reveal key={stat.label} delay={i * 0.05}>
              <p className="text-[clamp(3.5rem,7vw,var(--text-display-lg))] leading-[1] font-medium tracking-[-0.03em]">
                {stat.value}
              </p>
              <p className="text-body border-ink/16 mt-4 border-t pt-4 font-medium tracking-[-0.5px]">
                {stat.label}
              </p>
              <p className="label text-ink/50 mt-1">{stat.detail}</p>
            </Reveal>
          ))}
        </div>

        <div className="mt-28 lg:mt-36">
          <Reveal>
            <SectionLabel
              index="08"
              name="Info"
              right={`© ${profile.portfolioYear}`}
            />
          </Reveal>

          <dl className="mt-12 sm:mt-16">
            {info.map((row, i) => (
              <Reveal key={row.key} delay={i * 0.04}>
                <div className="border-ink/16 grid grid-cols-12 gap-4 border-b py-5">
                  <dt className="label text-ink/50 col-span-12 md:col-span-3">
                    ({row.key})
                  </dt>
                  <dd className="text-body col-span-12 tracking-[-0.5px] md:col-span-9">
                    {row.value}
                  </dd>
                </div>
              </Reveal>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
