import type { Metadata } from "next";
import { InquiryCard } from "@/components/InquiryCard";
import { ProjectPicture } from "@/components/ProjectPicture";
import { Button, Eyebrow, Heading, TextLink } from "@/components/ui";
import { about, portrait } from "@/content/about.ru";
import { property } from "@/content/property.ru";

export const metadata: Metadata = { title: about.metaTitle, description: about.metaDescription };

export default function AboutPage() {
  return (
    <main>
      <section className="container-site grid gap-10 py-12 lg:grid-cols-[1.1fr_0.9fr] lg:items-center lg:gap-20 lg:py-20">
        <div>
          <Eyebrow>{about.eyebrow}</Eyebrow>
          <Heading as="h1" lines={about.title} className="mt-6 text-5xl md:text-6xl xl:text-7xl" />
          <p className="mt-5 font-serif text-xl text-moss italic md:text-2xl">{about.role}</p>
          <p className="mt-8 max-w-xl text-lg leading-relaxed md:text-xl">{about.lead}</p>
          <div className="mt-10 flex flex-wrap gap-4">
            {about.ctas.map((c, i) => (
              <Button key={c.href} href={c.href} variant={i === 0 ? "solid" : "outline"}>
                {c.label}
              </Button>
            ))}
          </div>
          <p className="mt-8 text-sm text-moss">{about.place}</p>
        </div>
        <ProjectPicture
          image={portrait}
          priority
          sizes="(min-width: 1024px) 540px, 100vw"
          className="aspect-4/5 h-auto w-full object-cover object-[50%_60%]"
        />
      </section>

      {about.chapters.map((chapter, i) => (
        <section key={chapter.num} className={i % 2 === 0 ? "bg-paper-deep" : ""}>
          <div className="container-site py-16 lg:py-24">
            <div className="grid gap-6 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
              <div>
                <Eyebrow>{chapter.num}</Eyebrow>
                <Heading lines={chapter.title} className="mt-4 text-3xl md:text-5xl" />
              </div>
              <div className="max-w-2xl space-y-5 md:text-lg">
                {chapter.text.map((p) => (
                  <p key={p}>{p}</p>
                ))}
                {chapter.cta && (
                  <div className="pt-3">
                    <Button href={chapter.cta.href}>{chapter.cta.label}</Button>
                  </div>
                )}
              </div>
            </div>
            {/* Ширина колонок по пропорциям фото: в ряду все одной высоты. */}
            <div className="mt-10 flex flex-col gap-6 sm:flex-row lg:mt-14">
              {chapter.photos.map((image) => (
                <figure key={image.src} style={{ flexGrow: image.width / image.height }} className="sm:basis-0">
                  <ProjectPicture
                    image={image}
                    sizes={
                      chapter.photos.length === 1
                        ? "(min-width: 1280px) 1200px, 100vw"
                        : "(min-width: 1280px) 780px, (min-width: 640px) 65vw, 100vw"
                    }
                    className="h-auto w-full"
                  />
                  <figcaption className="mt-3 text-[13px] text-moss">{image.caption}</figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>
      ))}

      <section className="bg-forest text-paper">
        <blockquote className="container-site py-20 lg:py-28">
          <p className="max-w-4xl font-serif text-3xl leading-snug md:text-4xl lg:text-5xl">{about.idea}</p>
        </blockquote>
      </section>

      <section className="container-site py-16 lg:py-24">
        <div className="grid gap-14 lg:grid-cols-2 lg:gap-20">
          {about.facts.map((group) => (
            <div key={group.title}>
              <Heading lines={group.title} className="text-2xl md:text-3xl" />
              <dl className="mt-8">
                {group.rows.map(([years, role, place]) => (
                  <div key={years} className="grid gap-x-6 gap-y-1 border-t border-line py-5 sm:grid-cols-[6.5rem_1fr]">
                    <dt className="text-sm text-moss tabular-nums">{years}</dt>
                    <dd>
                      <p className="font-medium">{role}</p>
                      <p className="mt-1 text-sm text-moss">{place}</p>
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          ))}
        </div>
        <div className="mt-6 flex flex-col gap-8 border-t border-line pt-8 md:flex-row md:items-center md:justify-between">
          <p>
            <span className="font-medium">{about.languages.title}.</span> {about.languages.text}
          </p>
          <div className="flex flex-wrap gap-x-8 gap-y-4">
            {about.links.map((l) => (
              <TextLink key={l.href} href={l.href}>
                {l.label}
              </TextLink>
            ))}
          </div>
        </div>
      </section>

      <div id="contact" className="container-site scroll-mt-8 pb-16 lg:pb-24">
        <InquiryCard topic="property" copy={{ ...property.contact, eyebrow: undefined }} />
      </div>
    </main>
  );
}
