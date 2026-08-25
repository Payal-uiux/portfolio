import { education, experience, profile, strengths } from "@/content/profile";
import { Reveal } from "@/components/ui/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";

/**
 * (04) Experience.
 *
 * The first pass borrowed Fuel's pricing row literally — three bordered cards
 * with a big figure and a checklist each. On a portfolio that reads as a
 * pricing table, which is exactly wrong for a CV section.
 *
 * This is the same information in the page's own editorial language instead:
 * a labelled left column, the role at display size, and numbered hairline rows
 * for the work — the rhythm the section markers and archive already use.
 */
export function Experience() {
  return (
    <section id="experience" className="bg-paper text-ink relative z-30">
      <div className="px-6 pt-24 pb-24 lg:pt-32 lg:pb-32">
        <Reveal>
          <SectionLabel
            index="04"
            name="Experience"
            right={`© ${profile.portfolioYear}`}
          />
        </Reveal>

        <div className="mt-14 grid gap-10 sm:mt-20 md:grid-cols-12 md:gap-6">
          <div className="md:col-span-3">
            <Reveal>
              <p className="label text-ink/50">(Role)</p>
              <p className="text-body mt-2 tracking-[-0.5px]">
                {experience.period}
              </p>
              <p className="text-body text-ink/60 mt-1 tracking-[-0.5px]">
                {experience.org}
              </p>
            </Reveal>
          </div>

          <div className="md:col-start-5 md:col-end-13">
            <Reveal>
              <h3 className="text-[clamp(2rem,4.4vw,var(--text-display-sm))] leading-[1.05] font-medium tracking-[-1.7px]">
                {experience.role}
              </h3>
              <p className="text-body text-ink/70 mt-6 max-w-[52ch]">
                {experience.summary}
              </p>
            </Reveal>

            <ul className="border-ink/16 mt-12 border-t">
              {experience.deliverables.map((item, i) => (
                <Reveal key={item} delay={i * 0.04}>
                  <li className="border-ink/16 grid grid-cols-12 items-baseline gap-4 border-b py-4">
                    <span className="label text-ink/40 col-span-2">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="text-body col-span-10 tracking-[-0.5px]">
                      {item}
                    </span>
                  </li>
                </Reveal>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-24 grid gap-10 md:grid-cols-12 md:gap-6 lg:mt-32">
          <div className="md:col-span-3">
            <Reveal>
              <p className="label text-ink/50">(Education)</p>
            </Reveal>
          </div>
          <div className="md:col-start-5 md:col-end-13">
            <ul className="border-ink/16 border-t">
              {education.map((row, i) => (
                <Reveal key={row.title} delay={i * 0.04}>
                  <li className="border-ink/16 grid grid-cols-12 items-baseline gap-4 border-b py-4">
                    <span className="text-body col-span-12 tracking-[-0.5px] md:col-span-7">
                      {row.title}
                    </span>
                    <span className="label text-ink/50 col-span-12 md:col-span-5 md:text-right">
                      {row.detail}
                    </span>
                  </li>
                </Reveal>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-20 grid gap-10 md:grid-cols-12 md:gap-6 lg:mt-24">
          <div className="md:col-span-3">
            <Reveal>
              <p className="label text-ink/50">(Strengths)</p>
            </Reveal>
          </div>
          <div className="md:col-start-5 md:col-end-13">
            <Reveal>
              <ul className="flex flex-wrap gap-x-2 gap-y-2">
                {strengths.map((item) => (
                  <li
                    key={item}
                    className="label border-ink/16 text-ink/70 border px-3 py-2"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
