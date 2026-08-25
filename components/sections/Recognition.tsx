import Image from "next/image";
import { profile, recognition } from "@/content/profile";
import { Reveal } from "@/components/ui/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";

/**
 * (05) Recognition, on Fuel's testimonial layout: a tall image at the left
 * gutter, a 56px quote starting at ~33%, then a rule and a footer row of
 * attribution plus two figures.
 *
 * Fuel fills those two figures with invented traction ("122+ success rate",
 * "99% client satisfaction"). Payal has no such numbers, so they carry the two
 * documents the quote actually comes from — both scanned and linkable, so the
 * claim is checkable rather than asserted.
 */
export function Recognition() {
  return (
    <section id="recognition" className="bg-paper text-ink relative z-30">
      <div className="px-6 pt-24 pb-24 lg:pt-32 lg:pb-32">
        <Reveal>
          <SectionLabel
            index="05"
            name="Recognition"
            right={`© ${profile.portfolioYear}`}
          />
        </Reveal>

        <div className="mt-14 grid gap-10 sm:mt-20 md:grid-cols-12 md:gap-6">
          <Reveal className="md:col-span-2">
            <div className="border-ink/10 relative aspect-[3/4] w-full overflow-hidden border bg-white">
              <Image
                src={recognition.documents[1].src}
                alt={recognition.documents[1].title}
                fill
                sizes="(min-width: 768px) 16vw, 100vw"
                className="object-cover object-top"
              />
            </div>
          </Reveal>

          <Reveal className="md:col-start-5 md:col-end-13">
            <blockquote className="text-display-sm leading-[1] font-medium tracking-[-1.7px] text-balance">
              &ldquo;{recognition.quote}&rdquo;
            </blockquote>
            <p className="text-body text-ink/60 mt-8 max-w-[52ch] tracking-[-0.5px]">
              {recognition.longQuote}
            </p>
          </Reveal>
        </div>

        <div className="border-ink/16 mt-16 grid gap-8 border-t pt-6 sm:mt-20 md:grid-cols-12 md:gap-6">
          <div className="md:col-start-5 md:col-end-9">
            <p className="text-body font-medium tracking-[-0.5px]">
              {recognition.source}
            </p>
            <p className="label text-ink/50 mt-1">{recognition.sourceDetail}</p>
          </div>

          {recognition.documents.map((doc) => (
            <a
              key={doc.title}
              href={doc.src}
              target="_blank"
              rel="noreferrer"
              className="group flex items-start gap-3 md:col-span-2"
            >
              <span className="border-ink/10 relative block size-11 shrink-0 overflow-hidden border bg-white">
                <Image
                  src={doc.src}
                  alt=""
                  fill
                  sizes="44px"
                  className="object-cover object-top"
                />
              </span>
              <span className="min-w-0">
                <span className="label group-hover:text-ink block transition-colors duration-300">
                  {doc.title}
                </span>
                <span className="label text-ink/50 mt-1 block">
                  {doc.detail}
                </span>
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
