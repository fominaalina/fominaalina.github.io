import type { Metadata } from "next";
import Link from "next/link";
import { InquiryCard } from "@/components/InquiryCard";
import { InteriorGroup, ZoomableDrawing } from "@/components/ProjectGallery";
import { ProjectPicture } from "@/components/ProjectPicture";
import { Eyebrow, Heading } from "@/components/ui";
import { portfolio, projects } from "@/content/projects.ru";
import { pages } from "@/content/ru";

const page = pages["architecture"];

export const metadata: Metadata = { title: page.title, description: page.lead };

export default function Page() {
  const { jump, publicWorks, privateWorks, interiors, labels } = portfolio;

  return (
    <main>
      <section className="container-site py-16 lg:py-24">
        <Eyebrow>{page.eyebrow}</Eyebrow>
        <Heading as="h1" lines={page.title} className="mt-6 max-w-3xl text-4xl md:text-5xl xl:text-6xl" />
        <p className="mt-8 max-w-xl text-moss">{page.lead}</p>
        <nav aria-label={portfolio.eyebrow} className="mt-10 flex flex-wrap gap-x-8 gap-y-4 text-[13px] font-medium">
          {jump.map((item) => (
            <a key={item.href} href={item.href} className="border-b border-current pb-1 hover:opacity-60">
              {item.label} <span aria-hidden>↓</span>
            </a>
          ))}
        </nav>
      </section>

      {/* Общественные здания и сооружения */}
      <section id="public" className="scroll-mt-6 bg-paper-deep">
        <div className="container-site py-16 lg:py-24">
          <div className="grid gap-8 lg:grid-cols-2 lg:gap-16">
            <div>
              <Eyebrow>{publicWorks.eyebrow}</Eyebrow>
              <Heading lines={publicWorks.title} className="mt-5 text-3xl md:text-5xl" />
            </div>
            <div className="space-y-4">
              {publicWorks.text.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </div>
          <div className="mt-12">
            <ZoomableDrawing image={publicWorks.drawing} />
          </div>
        </div>
      </section>

      {/* Частные проекты */}
      <section id="private" className="container-site scroll-mt-6 py-16 lg:py-24">
        <div className="grid gap-6 lg:grid-cols-2 lg:gap-16">
          <div>
            <Eyebrow>{privateWorks.eyebrow}</Eyebrow>
            <Heading lines={privateWorks.title} className="mt-5 text-3xl md:text-5xl" />
          </div>
          <p className="max-w-xl text-moss lg:self-end">{privateWorks.text}</p>
        </div>

        <ul className="mt-12 grid gap-x-6 gap-y-14 md:grid-cols-2 lg:mt-16 lg:gap-y-20">
          {projects.map((project, i) => (
            <li key={project.slug} className={i === 0 ? "md:col-span-2" : ""}>
              <Link
                href={`/architecture/${project.slug}/`}
                className={`group grid gap-6 ${i === 0 ? "lg:grid-cols-[1.7fr_1fr] lg:items-center lg:gap-12" : ""}`}
              >
                <div className="overflow-hidden">
                  <ProjectPicture
                    image={project.images[0]}
                    sizes={i === 0 ? "(min-width: 1024px) 740px, 100vw" : "(min-width: 768px) 590px, 100vw"}
                    className="aspect-3/2 w-full object-cover transition-transform duration-700 group-hover:scale-[1.02]"
                  />
                </div>
                <div>
                  <p className="text-[13px] text-moss">{project.place}</p>
                  <h3 className={`mt-2 font-serif leading-tight ${i === 0 ? "text-3xl md:text-4xl" : "text-2xl md:text-3xl"}`}>
                    {project.title}
                  </h3>
                  <p className="mt-3 max-w-md text-moss">{project.summary}</p>
                  <span className="mt-5 inline-flex items-center gap-2 border-b border-current pb-1 text-[13px] font-medium group-hover:opacity-60">
                    {labels.open} <span aria-hidden>→</span>
                  </span>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {/* Интерьеры */}
      <section id="interiors" className="scroll-mt-6 bg-paper-deep">
        <div className="container-site py-16 lg:py-24">
          <div className="grid gap-6 lg:grid-cols-2 lg:gap-16">
            <div>
              <Eyebrow>{interiors.eyebrow}</Eyebrow>
              <Heading lines={interiors.title} className="mt-5 text-3xl md:text-5xl" />
            </div>
            <p className="max-w-xl text-moss lg:self-end">{interiors.text}</p>
          </div>
          <div className="mt-12 space-y-16 lg:mt-16 lg:space-y-20">
            {interiors.groups.map((g) => (
              <InteriorGroup key={g.title} title={g.title} wide={g.wide} tall={g.tall} />
            ))}
          </div>
        </div>
      </section>

      <div className="container-site py-16 lg:py-24">
        <InquiryCard />
      </div>
    </main>
  );
}
