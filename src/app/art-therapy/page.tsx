import type { Metadata } from "next";
import { InquiryCard } from "@/components/InquiryCard";
import { ProjectPicture } from "@/components/ProjectPicture";
import { Eyebrow, Heading } from "@/components/ui";
import { art } from "@/content/art.ru";

export const metadata: Metadata = {
  title: art.metaTitle,
  description: art.metaDescription,
};

export default function ArtTherapyPage() {
  const { hero, services } = art;
  return (
    <main>
      <section className="container-site grid gap-10 py-12 lg:grid-cols-[1.1fr_0.9fr] lg:items-center lg:gap-20 lg:py-20">
        <div>
          <Eyebrow>{hero.eyebrow}</Eyebrow>
          <Heading
            as="h1"
            lines={hero.title}
            className="mt-6 text-5xl md:text-6xl xl:text-7xl"
          />
          <p className="mt-8 max-w-xl text-lg leading-relaxed md:text-xl">
            {hero.lead}
          </p>
          <p className="mt-6 font-serif text-xl text-moss italic">
            {hero.note}
          </p>
        </div>
        <ProjectPicture
          image={hero.image}
          priority
          sizes="(min-width: 1024px) 540px, 100vw"
          className="aspect-4/5 h-auto w-full object-cover"
        />
      </section>

      {/* Три формата: короткое оглавление со ссылками на разделы */}
      <section className="container-site pb-16 lg:pb-24">
        <Heading lines={art.formatsTitle} className="text-3xl md:text-4xl" />
        <ul className="mt-8 grid gap-px border border-line bg-line md:grid-cols-3">
          {services.map((s) => (
            <li key={s.id} className="bg-paper">
              <a
                href={`#${s.id}`}
                className="group flex h-full flex-col p-6 hover:bg-paper-deep lg:p-8"
              >
                <span className="eyebrow">
                  {s.num} · {s.label}
                </span>
                <h3 className="mt-4 font-serif text-2xl">{s.title}</h3>
                <p className="mt-3 text-moss">{s.short}</p>
                <span
                  className="mt-auto pt-6 text-[13px] font-medium"
                  aria-hidden
                >
                  Подробнее{" "}
                  <span className="inline-block transition-transform group-hover:translate-y-0.5">
                    ↓
                  </span>
                </span>
              </a>
            </li>
          ))}
        </ul>
      </section>

      {services.map((s, i) => {
        const single = s.photos.length === 1;
        const steps = s.steps && (
          <ol className="mt-8">
            {s.steps.map((step, n) => (
              <li
                key={step.title}
                className="grid grid-cols-[2.5rem_1fr] border-t border-line py-5"
              >
                <span className="font-serif text-2xl text-moss">{n + 1}</span>
                <div>
                  <p className="font-medium">{step.title}</p>
                  <p className="mt-1 text-base text-moss">{step.text}</p>
                </div>
              </li>
            ))}
          </ol>
        );
        const text = (
          <div className="max-w-2xl md:text-lg">
            <div className="space-y-5">
              {s.text.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
            {steps}
          </div>
        );
        const heading = (
          <>
            <Eyebrow>
              {s.num} · {s.label}
            </Eyebrow>
            <Heading lines={s.title} className="mt-4 text-3xl md:text-5xl" />
          </>
        );
        return (
          <section
            key={s.id}
            id={s.id}
            className={`scroll-mt-8 ${i % 2 === 0 ? "bg-paper-deep" : ""}`}
          >
            <div className="container-site py-16 lg:py-24">
              {single ? (
                /* Одно фото: текст слева, фото справа. */
                <div className="grid gap-10 lg:grid-cols-2 lg:items-center lg:gap-16">
                  <div>
                    {heading}
                    <div className="mt-6">{text}</div>
                  </div>
                  <figure
                    className={
                      s.photos[0].height > s.photos[0].width
                        ? "mx-auto w-full max-w-md"
                        : ""
                    }
                  >
                    <ProjectPicture
                      image={s.photos[0]}
                      sizes="(min-width: 1024px) 600px, 100vw"
                      className="h-auto w-full"
                    />
                    <figcaption className="mt-3 text-[13px] text-moss">
                      {s.photos[0].caption}
                    </figcaption>
                  </figure>
                </div>
              ) : (
                <>
                  <div className="grid gap-6 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
                    <div>{heading}</div>
                    {text}
                  </div>
                  {/* Ширина колонок по пропорциям фото: в ряду все одной высоты. */}
                  <div className="mt-10 flex flex-col gap-6 sm:flex-row lg:mt-14">
                    {s.photos.map((image) => (
                      <figure
                        key={image.src}
                        style={{ flexGrow: image.width / image.height }}
                        className="sm:basis-0"
                      >
                        <ProjectPicture
                          image={image}
                          sizes="(min-width: 1280px) 780px, (min-width: 640px) 60vw, 100vw"
                          className="h-auto w-full"
                        />
                        <figcaption className="mt-3 text-[13px] text-moss">
                          {image.caption}
                        </figcaption>
                      </figure>
                    ))}
                  </div>
                </>
              )}
            </div>
          </section>
        );
      })}

      <div className="container-site py-16 lg:py-24">
        <InquiryCard topic="art" copy={art.contact} />
        <p className="mt-6 text-sm text-moss">{art.note}</p>
      </div>
    </main>
  );
}
