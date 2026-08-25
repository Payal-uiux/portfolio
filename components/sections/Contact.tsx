import { nav, profile } from "@/content/profile";
import { AngledPanel } from "@/components/ui/AngledPanel";
import { Reveal } from "@/components/ui/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";

/**
 * (09) Contact and the footer, on Fuel's closing panel: "Let's work together"
 * and the email address stacked at 56px from the left gutter, then a footer
 * row. Dark, so the page ends the way it opened.
 */
export function Contact() {
  const year = new Date().getFullYear();

  return (
    <AngledPanel id="contact" tone="ink">
      <div className="px-6 pt-[13vw] pb-10 sm:pt-[8vw]">
        <Reveal>
          <SectionLabel
            index="09"
            name="Contact"
            right={`© ${profile.portfolioYear}`}
            tone="light"
          />
        </Reveal>

        <div className="mt-16 sm:mt-24">
          <Reveal>
            <p className="text-display-sm leading-[1.05] font-medium tracking-[-1.7px] text-white">
              Let&rsquo;s work together
            </p>
          </Reveal>
          <Reveal delay={0.05}>
            <a
              href={`mailto:${profile.email}`}
              className="text-display-sm mt-1 block leading-[1.05] font-medium tracking-[-1.7px] text-white/50 transition-colors duration-300 hover:text-white"
            >
              {profile.email}
            </a>
          </Reveal>
        </div>

        <Reveal>
          <div className="mt-16 grid gap-8 sm:mt-24 md:grid-cols-12">
            <div className="md:col-span-3">
              <p className="label text-white/50">(Phone)</p>
              <a
                href={profile.phoneHref}
                className="text-body mt-2 block tracking-[-0.5px] text-white"
              >
                {profile.phone}
              </a>
            </div>
            <div className="md:col-span-4">
              <p className="label text-white/50">(LinkedIn)</p>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noreferrer"
                className="text-body mt-2 block tracking-[-0.5px] text-white"
              >
                {profile.linkedinLabel}
              </a>
            </div>
            <div className="md:col-span-3">
              <p className="label text-white/50">(Location)</p>
              <p className="text-body mt-2 tracking-[-0.5px] text-white">
                {profile.location}
              </p>
            </div>
          </div>
        </Reveal>

        <footer className="mt-24 border-t border-white/16 pt-6 lg:mt-32">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <a
              href="#home"
              className="text-label-lg flex items-center gap-2 tracking-[-0.5px] text-white"
            >
              <span aria-hidden="true" className="grid grid-cols-2 gap-[2px]">
                <span className="block size-[5px] bg-white/35" />
                <span className="block size-[5px] bg-white" />
                <span className="block size-[5px] bg-white" />
                <span className="block size-[5px] bg-white/35" />
              </span>
              {profile.wordmark}
              <span aria-hidden="true" className="text-label -translate-y-1">
                &reg;
              </span>
            </a>

            <nav aria-label="Footer">
              <ul className="flex flex-wrap gap-x-8 gap-y-2">
                {nav.map((item) => (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      className="label text-white/60 transition-colors duration-300 hover:text-white"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            <p className="label text-white/50">
              &copy; {year} {profile.firstName} {profile.lastName}
            </p>
          </div>
        </footer>
      </div>
    </AngledPanel>
  );
}
