import type { Metadata } from "next";
import { InquiryCard } from "@/components/InquiryCard";
import { AlbumShelf, BeforeAfterPair, ZoomableDrawing } from "@/components/ProjectGallery";
import { Button, Eyebrow, Heading } from "@/components/ui";
import { property } from "@/content/property.ru";

const { hero, example, result, contact } = property;

export const metadata: Metadata = { title: hero.title, description: hero.lead };

export default function Page() {

  return (
    <main>
      {/* Первый экран: три типа клиентов и кнопка */}
      <section className="container-site py-16 lg:py-24">
        <Eyebrow>{hero.eyebrow}</Eyebrow>
        <Heading as="h1" lines={hero.title} className="mt-6 max-w-4xl text-4xl md:text-5xl xl:text-6xl" />
        <p className="mt-8 max-w-2xl text-moss md:text-lg">{hero.lead}</p>

        <ul className="mt-14 grid gap-px border border-line bg-line md:grid-cols-3">
          {hero.audience.map((a, i) => (
            <li key={a.title} className="bg-paper p-6 lg:p-8">
              <BeforeAfterPair {...a.pair} />
              <p className="mt-6 border-b border-line pb-3 text-sm tracking-[0.15em] text-moss">
                {String(i + 1).padStart(2, "0")}
              </p>
              <h3 className="mt-4 font-serif text-2xl leading-snug">{a.title}</h3>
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

      {/* 01 · С чего всё начинается: пример Генуи */}
      <section id="example" className="scroll-mt-8 bg-paper-deep">
        <div className="container-site py-16 lg:py-24">
          <Eyebrow>{example.eyebrow}</Eyebrow>
          <div className="mt-5 grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
            <div>
              <p className="text-[13px] tracking-[0.2em] text-moss uppercase italic">{example.place}</p>
              <Heading lines={example.title} className="mt-4 text-3xl md:text-5xl" />
              <p className="mt-6 max-w-2xl text-moss md:text-lg">{example.lead}</p>
            </div>
            <table className="w-full self-end text-[15px]">
              <thead>
                <tr className="border-b border-ink/20 text-left">
                  <th className="pb-3 pr-6 font-medium">{example.exchange.send}</th>
                  <th className="pb-3 font-medium">{example.exchange.get}</th>
                </tr>
              </thead>
              <tbody>
                {example.exchange.rows.map(([send, get]) => (
                  <tr key={send} className="border-b border-line align-top">
                    <td className="py-4 pr-6 text-moss">{send}</td>
                    <td className="py-4">{get}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-12 lg:mt-16">
            <ZoomableDrawing image={example.composition} />
          </div>

          <blockquote className="mt-12 max-w-3xl border-l-2 border-forest pl-6 font-serif text-2xl leading-snug md:text-3xl">
            {example.phrase}
          </blockquote>
        </div>
      </section>

      {/* 02 · Что вы получаете: три альбома */}
      <section id="albums" className="container-site scroll-mt-8 py-16 lg:py-24">
        <Eyebrow>{result.eyebrow}</Eyebrow>
        <div className="mt-5 grid gap-6 lg:grid-cols-2 lg:gap-16">
          <Heading lines={result.title} className="text-3xl md:text-5xl" />
          <p className="max-w-xl text-moss md:text-lg lg:self-end">{result.lead}</p>
        </div>
        <div className="mt-12 bg-paper-deep/60 px-6 py-12 md:px-10 lg:mt-16 lg:px-14 lg:py-16">
          <AlbumShelf albums={result.albums} openLabel={result.open} />
          <p className="mt-12 text-center text-[13px] tracking-[0.28em] text-moss uppercase italic">{result.place}</p>
        </div>
        <p className="mt-4 text-[13px] text-moss">{result.note}</p>
      </section>

      {/* 03 · Переход к своей недвижимости */}
      <div className="container-site pb-16 lg:pb-24">
        <InquiryCard topic="property" copy={contact} />
      </div>
    </main>
  );
}
