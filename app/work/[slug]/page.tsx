import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { profile } from "@/content/profile";
import { getProject, projects, projectsPeriod } from "@/content/projects";
import { Reveal } from "@/components/ui/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";

/** params is a promise in the App Router from Next 15 on. */
type ProjectPageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  return {
    title: `${project.title} — ${profile.firstName} ${profile.lastName}`,
    description: project.summary,
  };
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const index = projects.findIndex((p) => p.slug === slug);
  const next = projects[(index + 1) % projects.length];
  const number = String(index + 1).padStart(2, "0");

  return (
    <main className="bg-paper text-ink min-h-svh">
      <div className="px-6 pt-16 pb-24 lg:pb-32">
        <SectionLabel
          index={number}
          name={project.subtitle}
          right={projectsPeriod.marker}
        />

        <Reveal>
          <h1 className="mt-16 max-w-[18ch] text-[clamp(2rem,4.9vw,var(--text-display-md))] leading-[1] font-medium tracking-[-0.03em] text-balance sm:mt-24">
            {project.title}
          </h1>
        </Reveal>

        {project.cover ? (
          <Reveal delay={0.05}>
            <div className="border-ink/10 relative mt-14 aspect-video w-full overflow-hidden border bg-[#ecebe8] sm:mt-20">
              <Image
                src={project.cover}
                alt={`${project.title} — design screens`}
                fill
                priority
                sizes="100vw"
                className="object-cover"
              />
            </div>
          </Reveal>
        ) : null}

        <div className="mt-16 grid gap-10 sm:mt-20 md:grid-cols-12 md:gap-6">
          <div className="md:col-span-3">
            <Reveal>
              <dl className="label text-ink/50 flex flex-col gap-5">
                <div>
                  <dt>(Role)</dt>
                  <dd className="text-ink mt-1.5">{profile.role}</dd>
                </div>
                <div>
                  <dt>(Timeline)</dt>
                  <dd className="text-ink mt-1.5">{projectsPeriod.label}</dd>
                </div>
                <div>
                  <dt>(Scope)</dt>
                  <dd className="text-ink mt-1.5">{project.subtitle}</dd>
                </div>
              </dl>
            </Reveal>
          </div>

          <div className="md:col-start-6 md:col-end-13">
            <Reveal>
              <p className="text-body text-ink/80 max-w-[52ch]">
                {project.summary}
              </p>
            </Reveal>

            {project.notes ? (
              <Reveal delay={0.05}>
                <ul className="border-ink/16 mt-10 border-t">
                  {project.notes.map((note) => (
                    <li
                      key={note}
                      className="text-body border-ink/16 max-w-[52ch] border-b py-4"
                    >
                      {note}
                    </li>
                  ))}
                </ul>
              </Reveal>
            ) : null}

            <Reveal delay={0.05}>
              <h2 className="label text-ink/50 mt-14">(Key features)</h2>
              <ul className="mt-5 grid gap-x-6 gap-y-2 sm:grid-cols-2">
                {project.keyFeatures.map((feature) => (
                  <li key={feature} className="text-body text-ink/70">
                    {feature}
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal delay={0.05}>
              <ul className="mt-12 flex flex-wrap gap-x-2 gap-y-1.5">
                {project.tags.map((tag) => (
                  <li
                    key={tag}
                    className="label border-ink/16 text-ink/60 border px-2 py-1.5"
                  >
                    {tag}
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal delay={0.05}>
              <a
                href={project.figmaUrl}
                target="_blank"
                rel="noreferrer"
                className="text-body group border-ink/30 hover:border-ink mt-12 flex max-w-[22rem] items-center justify-between border-b pb-3 tracking-[-0.5px] transition-colors duration-300"
              >
                Open the Figma file
                <span
                  aria-hidden="true"
                  className="border-ink/50 group-hover:border-ink size-2.5 border-t border-r transition-colors duration-300"
                />
              </a>
            </Reveal>
          </div>
        </div>

        <div className="border-ink/16 mt-24 border-t pt-6 lg:mt-32">
          <div className="flex items-end justify-between gap-6">
            <Link href="/" className="label text-ink/60 hover:text-ink">
              ← Index
            </Link>
            <Link href={`/work/${next.slug}`} className="group text-right">
              <span className="label text-ink/50 block">(Next)</span>
              <span className="text-display-xs mt-2 block leading-[1] font-medium tracking-[-1.4px]">
                {next.shortTitle}
              </span>
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
