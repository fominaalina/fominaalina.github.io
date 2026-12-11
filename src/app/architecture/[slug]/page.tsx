import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ProjectGallery } from "@/components/ProjectGallery";
import { Button, Heading } from "@/components/ui";
import { portfolio, projects } from "@/content/projects.ru";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  return project ? { title: project.title, description: project.summary } : {};
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  const index = projects.findIndex((p) => p.slug === slug);
  if (index === -1) notFound();

  const project = projects[index];
  const prev = projects[(index - 1 + projects.length) % projects.length];
  const next = projects[(index + 1) % projects.length];
  const { labels } = portfolio;

  return (
    <main>
      <article className="container-site py-10 lg:py-14">
        <Link href="/architecture/#private" className="text-[13px] font-medium text-moss hover:text-ink">
          <span aria-hidden>←</span> {labels.back}
        </Link>
        <header className="mt-8 grid gap-6 lg:grid-cols-[1.5fr_1fr] lg:items-end lg:gap-16">
          <Heading as="h1" lines={project.title} className="text-4xl text-balance md:text-5xl xl:text-6xl" />
          <p className="text-moss">{project.summary}</p>
        </header>

        <div className="mt-10">
          <ProjectGallery images={project.images} drawing={project.drawing}>
            <div className="grid gap-10 py-10 lg:grid-cols-[1fr_1.5fr] lg:gap-16 lg:py-16">
              <dl className="space-y-5 text-sm">
                {project.facts.map((fact) => (
                  <div key={fact.label}>
                    <dt className="text-[13px] text-moss">{fact.label}</dt>
                    <dd className="mt-0.5 font-medium">{fact.value}</dd>
                  </div>
                ))}
              </dl>
              <div className="max-w-2xl">
                <h2 className="sr-only">{labels.about}</h2>
                <div className="space-y-4">
                  {project.text.map((p) => (
                    <p key={p}>{p}</p>
                  ))}
                </div>
              </div>
            </div>
          </ProjectGallery>
        </div>
      </article>

      <nav aria-label="Другие проекты" className="container-site grid gap-8 border-t border-line py-12 sm:grid-cols-2">
        <Link href={`/architecture/${prev.slug}/`} className="group">
          <span className="text-[13px] text-moss">
            <span aria-hidden>←</span> {labels.prev}
          </span>
          <span className="mt-2 block font-serif text-2xl leading-tight group-hover:opacity-60">{prev.title}</span>
        </Link>
        <Link href={`/architecture/${next.slug}/`} className="group sm:text-right">
          <span className="text-[13px] text-moss">
            {labels.next} <span aria-hidden>→</span>
          </span>
          <span className="mt-2 block font-serif text-2xl leading-tight group-hover:opacity-60">{next.title}</span>
        </Link>
      </nav>

      <section className="bg-paper-deep">
        <div className="container-site flex flex-col gap-8 py-16 md:flex-row md:items-center md:justify-between">
          <Heading lines={labels.ctaTitle} className="text-3xl md:text-4xl" />
          <Button href="/contact/" className="self-start md:self-auto">
            {labels.cta}
          </Button>
        </div>
      </section>
    </main>
  );
}
