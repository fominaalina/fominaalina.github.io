import Link from "next/link";
import { ProjectPicture } from "@/components/ProjectPicture";
import { Button, Eyebrow, Heading, Placeholder, TextLink } from "@/components/ui";
import { portrait } from "@/content/about.ru";
import { home, showJournal } from "@/content/ru";

export default function Home() {
  const { hero, directions, property, about, events, journal, cta } = home;

  return (
    <main>
      {/* Первый экран */}
      <section className="container-site grid gap-10 py-16 lg:grid-cols-2 lg:items-center lg:py-24">
        <div>
          <Eyebrow>{hero.eyebrow}</Eyebrow>
          <Heading as="h1" lines={hero.title} className="mt-6 text-5xl md:text-6xl xl:text-7xl" />
          <p className="mt-8 max-w-md text-base text-moss">{hero.lead}</p>
          <div className="mt-10 flex flex-wrap gap-4">
            <Button href={hero.primary.href}>{hero.primary.label}</Button>
            <Button href={hero.secondary.href} variant="outline">
              {hero.secondary.label}
            </Button>
          </div>
        </div>
        <Placeholder tone="stone" label="Фото · интерьер" className="aspect-4/5 w-full lg:aspect-5/6" />
      </section>

      {/* Два направления */}
      <section id="directions" className="container-site grid gap-6 py-10 md:grid-cols-2">
        {directions.map((d) => (
          <Link key={d.href} href={d.href} className="group relative block overflow-hidden">
            <Placeholder tone={d.tone} className="aspect-4/3 transition-transform duration-700 group-hover:scale-[1.02]" />
            <div className="absolute inset-0 flex flex-col justify-between p-8 text-paper">
              <div>
                <h2 className="font-serif text-3xl md:text-4xl">{d.title}</h2>
                <p className="mt-4 max-w-xs text-sm text-paper/85">{d.text}</p>
              </div>
              <span className="inline-flex items-center gap-2 self-start border-b border-paper/60 pb-1 text-[13px]">
                Подробнее <span aria-hidden>→</span>
              </span>
            </div>
          </Link>
        ))}
      </section>

      {/* Property Potential */}
      <section className="my-10 bg-paper-deep">
        <div className="container-site grid gap-10 py-16 lg:grid-cols-[1fr_1.3fr] lg:items-center">
          <div>
            <Eyebrow>{property.eyebrow}</Eyebrow>
            <Heading lines={property.title} className="mt-5 text-4xl md:text-5xl" />
            <p className="mt-6 max-w-md text-moss">{property.text}</p>
            <Button href={property.cta.href} className="mt-8">
              {property.cta.label}
            </Button>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <Placeholder tone="stone" label="До" className="aspect-4/3" />
            <Placeholder tone="interior" label="После" className="aspect-4/3" />
          </div>
        </div>
      </section>

      {/* Обо мне */}
      <section className="container-site grid gap-10 py-16 lg:grid-cols-[0.8fr_1.2fr_0.7fr] lg:items-center">
        <ProjectPicture
          image={portrait}
          sizes="(min-width: 1024px) 380px, 100vw"
          className="aspect-4/5 h-auto w-full object-cover object-[50%_60%]"
        />
        <div>
          <Eyebrow>{about.eyebrow}</Eyebrow>
          <Heading lines={about.title} className="mt-5 text-4xl md:text-5xl" />
          <p className="mt-6 text-moss">{about.text}</p>
          <TextLink href={about.cta.href} className="mt-8">
            {about.cta.label}
          </TextLink>
        </div>
        <blockquote className="border-l border-line pl-8 font-serif text-xl italic leading-relaxed text-moss">
          «{about.quote}»
        </blockquote>
      </section>

      {/* События */}
      <section className="container-site grid gap-10 border-t border-line py-16 lg:grid-cols-[0.8fr_1.2fr]">
        <div>
          <Eyebrow>{events.eyebrow}</Eyebrow>
          <Heading lines={events.title} className="mt-5 text-3xl md:text-4xl" />
          <TextLink href={events.cta.href} className="mt-6">
            {events.cta.label}
          </TextLink>
        </div>
        <div className="grid gap-6 sm:grid-cols-2">
          {events.items.map((e) => (
            <article key={e.title} className="flex gap-5 bg-paper-deep p-5">
              <Placeholder tone={e.tone} className="h-28 w-24 shrink-0" />
              <div className="text-sm">
                <h3 className="font-serif text-lg leading-snug">{e.title}</h3>
                <p className="mt-3 text-xs text-moss">{e.meta}</p>
                <p className="text-xs text-moss">{e.format}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Журнал */}
      {showJournal && (
        <section className="container-site grid gap-10 border-t border-line py-16 lg:grid-cols-[0.8fr_2fr]">
          <div>
            <Eyebrow>{journal.eyebrow}</Eyebrow>
            <Heading lines={journal.title} className="mt-5 text-3xl md:text-4xl" />
            <TextLink href={journal.cta.href} className="mt-6">
              {journal.cta.label}
            </TextLink>
          </div>
          <div className="grid gap-6 sm:grid-cols-3">
            {journal.items.map((j) => (
              <article key={j.title}>
                <Placeholder tone={j.tone} className="aspect-3/2" />
                <h3 className="mt-4 text-sm leading-snug">{j.title}</h3>
              </article>
            ))}
          </div>
        </section>
      )}

      {/* Призыв к действию */}
      <section className="bg-paper-deep">
        <div className="container-site grid gap-8 py-20 lg:grid-cols-2 lg:items-center">
          <Heading lines={cta.title} className="text-3xl md:text-4xl" />
          <div className="flex flex-col gap-4 sm:flex-row sm:flex-wrap">
            <Button href={cta.primary.href} variant="outline">
              {cta.primary.label}
            </Button>
            <Button href={cta.secondary.href} variant="outline">
              {cta.secondary.label}
            </Button>
          </div>
        </div>
      </section>
    </main>
  );
}
