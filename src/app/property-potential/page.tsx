import type { Metadata } from "next";
import { InquiryCard } from "@/components/InquiryCard";
import { ZoomableDrawing } from "@/components/ProjectGallery";
import { ProjectPicture } from "@/components/ProjectPicture";
import { Button, Eyebrow, Heading } from "@/components/ui";
import { property } from "@/content/property.ru";

const { hero, example, included, price } = property;

/** Значки трёх типов клиентов: поиск, свой дом, ключи. */
function AudienceIcon({ name }: { name: (typeof hero.audience)[number]["icon"] }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 48 48"
      className="size-12 text-forest"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {name === "search" && (
        <>
          <path d="M6 22 22 9l16 13" />
          <path d="M10 19v19h12" />
          <circle cx="33" cy="33" r="6" />
          <path d="m37.5 37.5 5 5" />
        </>
      )}
      {name === "home" && (
        <>
          <path d="M6 22 24 8l18 14" />
          <path d="M10 19v21h28V19" />
          <path d="M20 40V29h8v11" />
          <path d="M33 6v7" />
        </>
      )}
      {name === "key" && (
        <>
          <circle cx="16" cy="32" r="8" />
          <circle cx="16" cy="32" r="2.5" />
          <path d="m22 26 18-18" />
          <path d="m34 14 5 5" />
          <path d="m29 19 4 4" />
        </>
      )}
    </svg>
  );
}

export const metadata: Metadata = { title: hero.title, description: hero.lead };

function Caption({ children }: { children: string | undefined }) {
  return <figcaption className="mt-3 text-[13px] text-moss">{children}</figcaption>;
}

export default function Page() {
  const { budget } = example;

  return (
    <main>
      {/* Первый экран: три типа клиентов и кнопка */}
      <section className="container-site py-16 lg:py-24">
        <Eyebrow>{hero.eyebrow}</Eyebrow>
        <Heading as="h1" lines={hero.title} className="mt-6 max-w-4xl text-4xl md:text-5xl xl:text-6xl" />
        <p className="mt-8 max-w-2xl text-moss md:text-lg">{hero.lead}</p>

        <h2 className="eyebrow mt-14 block">{hero.audienceLabel}</h2>
        <ul className="mt-6 grid gap-px border border-line bg-line md:grid-cols-3">
          {hero.audience.map((a) => (
            <li key={a.title} className="bg-paper p-8">
              <AudienceIcon name={a.icon} />
              <h3 className="mt-6 font-serif text-2xl leading-snug">{a.title}</h3>
              <p className="mt-3 text-moss">{a.text}</p>
            </li>
          ))}
        </ul>

        <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:flex-wrap">
          <a
            href={hero.send.href}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-3 bg-forest px-6 py-3.5 text-[13px] font-medium tracking-wide text-paper transition-colors hover:bg-moss"
          >
            {hero.send.label}
            <span aria-hidden>→</span>
          </a>
          <Button href={hero.example.href} variant="outline" className="justify-center">
            {hero.example.label}
          </Button>
        </div>
      </section>

      {/* Пример: Генуя */}
      <section id="example" className="scroll-mt-8 bg-paper-deep">
        <div className="container-site py-16 lg:py-24">
          <Eyebrow>{example.eyebrow}</Eyebrow>
          <Heading lines={example.title} className="mt-5 text-3xl md:text-5xl" />
          <p className="mt-6 max-w-2xl text-moss md:text-lg">{example.lead}</p>

          {/* Было / стало: один план → три альбома */}
          <div className="mt-12 grid items-center gap-6 lg:grid-cols-[0.75fr_auto_3fr] lg:gap-8">
            <div className="mx-auto w-full max-w-[220px] lg:max-w-none">
              <ZoomableDrawing image={example.before} />
            </div>
            <svg
              aria-hidden
              viewBox="0 0 48 24"
              className="mx-auto h-6 w-12 rotate-90 text-moss lg:rotate-0"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M2 12h42M36 5l8 7-8 7" />
            </svg>
            <ZoomableDrawing image={example.after} />
          </div>
          <ol className="mt-10 grid gap-8 md:grid-cols-3">
            {example.albums.map((a, i) => (
              <li key={a.title} className="flex gap-4">
                <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-forest text-sm text-paper">
                  {i + 1}
                </span>
                <div>
                  <h3 className="font-serif text-xl">{a.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-moss">{a.text}</p>
                </div>
              </li>
            ))}
          </ol>

          {/* Наблюдения */}
          <h3 className="mt-16 font-serif text-2xl md:text-3xl">{example.notesTitle}</h3>
          <ol className="mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {example.notes.map((n, i) => (
              <li key={n.title} className="border-t border-ink/20 pt-5">
                <span className="eyebrow">{String(i + 1).padStart(2, "0")}</span>
                <h4 className="mt-3 font-serif text-xl">{n.title}</h4>
                <p className="mt-2 text-sm leading-relaxed text-moss">{n.text}</p>
              </li>
            ))}
          </ol>

          {/* Визуализации */}
          <h3 className="mt-16 font-serif text-2xl md:text-3xl">{example.visualsTitle}</h3>
          <div className="mt-8 grid gap-4 md:grid-cols-2">
            {example.visualsWide.map((v) => (
              <figure key={v.src}>
                <ProjectPicture image={v} sizes="(min-width: 768px) 50vw, 100vw" className="aspect-3/2 h-auto w-full object-cover" />
                <Caption>{v.caption}</Caption>
              </figure>
            ))}
          </div>
          <div className="mt-4 grid gap-4 sm:grid-cols-3">
            {example.visualsTall.map((v) => (
              <figure key={v.src}>
                <ProjectPicture image={v} sizes="(min-width: 640px) 33vw, 100vw" className="aspect-2/3 h-auto w-full object-cover" />
                <Caption>{v.caption}</Caption>
              </figure>
            ))}
          </div>
          <p className="mt-4 max-w-2xl text-[13px] text-moss">{example.visualsNote}</p>

          {/* Бюджет */}
          <div className="mt-16 grid gap-8 bg-paper p-8 md:p-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
            <div>
              <h3 className="font-serif text-2xl md:text-3xl">{budget.title}</h3>
              <p className="mt-3 text-moss">{budget.subtitle}</p>
              <p className="mt-8 font-serif text-4xl md:text-5xl">{budget.total[1]}</p>
            </div>
            <div>
              <table className="w-full text-[15px]">
                <tbody>
                  {budget.rows.map(([room, sum]) => (
                    <tr key={room} className="border-b border-line">
                      <th scope="row" className="py-3 text-left font-normal">
                        {room}
                      </th>
                      <td className="py-3 text-right tabular-nums whitespace-nowrap">{sum}</td>
                    </tr>
                  ))}
                  <tr>
                    <th scope="row" className="pt-4 text-left font-medium">
                      {budget.total[0]}
                    </th>
                    <td className="pt-4 text-right font-medium whitespace-nowrap">{budget.total[1]}</td>
                  </tr>
                </tbody>
              </table>
              <p className="mt-6 text-[13px] leading-relaxed text-moss">{budget.note}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Что входит */}
      <section className="container-site border-t border-line py-16 lg:py-24">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <Eyebrow>{included.eyebrow}</Eyebrow>
            <Heading lines={included.title} className="mt-5 text-3xl md:text-4xl" />
          </div>
          <ol className="grid gap-8 sm:grid-cols-2">
            {included.items.map((item, i) => (
              <li key={item.title} className="border-t border-ink/20 pt-5">
                <span className="eyebrow">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-3 font-serif text-xl">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-moss">{item.text}</p>
              </li>
            ))}
          </ol>
        </div>
        <h3 className="mt-16 font-serif text-2xl md:text-3xl">{included.albumsTitle}</h3>
        <div className="mt-8 grid gap-8 md:grid-cols-3">
          {included.albums.map((a) => (
            <ZoomableDrawing key={a.src} image={a} />
          ))}
        </div>
      </section>

      {/* Стоимость и сроки */}
      <section className="container-site border-t border-line py-16 lg:py-24">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <Eyebrow>{price.eyebrow}</Eyebrow>
            <Heading lines={price.title} className="mt-5 text-3xl md:text-4xl" />
          </div>
          <p className="max-w-xl text-moss md:text-lg">{price.text}</p>
        </div>
      </section>

      {/* Контакт */}
      <div className="container-site pb-16 lg:pb-24">
        <InquiryCard topic="property" />
      </div>
    </main>
  );
}
