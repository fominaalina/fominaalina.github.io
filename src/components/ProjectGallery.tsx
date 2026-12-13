"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import type { Project, ProjectImage } from "@/content/projects.ru";
import { portfolio } from "@/content/projects.ru";
import { ProjectPicture } from "./ProjectPicture";

const { labels } = portfolio;

function ZoomButton({ image, onOpen, children }: { image: ProjectImage; onOpen: () => void; children: ReactNode }) {
  return (
    <button
      type="button"
      onClick={onOpen}
      aria-label={`${labels.zoom}: ${image.alt}`}
      className="group block w-full cursor-zoom-in overflow-hidden focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-forest"
    >
      {children}
    </button>
  );
}

/** Просмотр на весь экран. Чертежи на узком экране не сжимаются, а прокручиваются. */
function Lightbox({
  images,
  drawingIndex,
  index,
  onChange,
}: {
  images: ProjectImage[];
  /** Номер чертежа или "all", если все картинки — листы альбома. */
  drawingIndex: number | "all";
  index: number | null;
  onChange: (index: number | null) => void;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const isOpen = index !== null;

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (isOpen && !dialog.open) dialog.showModal();
    if (!isOpen && dialog.open) dialog.close();
  }, [isOpen]);

  const step = (delta: number) => {
    if (index !== null) onChange((index + delta + images.length) % images.length);
  };
  const image = index === null ? null : images[index];
  const isDrawing = drawingIndex === "all" || index === drawingIndex;

  return (
    <dialog
      ref={ref}
      aria-label={image?.alt}
      onClose={() => onChange(null)}
      onKeyDown={(e) => {
        if (images.length < 2) return;
        if (e.key === "ArrowRight") step(1);
        if (e.key === "ArrowLeft") step(-1);
      }}
      className="m-0 h-dvh max-h-none w-screen max-w-none bg-ink text-paper backdrop:bg-ink"
    >
      {image && (
        <div className="flex h-full flex-col">
          <div className="flex items-center justify-between gap-4 px-5 py-3 text-[13px]">
            <span className="tabular-nums text-paper/70">
              {index! + 1} / {images.length}
            </span>
            <button type="button" onClick={() => onChange(null)} className="px-2 py-1 hover:opacity-70">
              {labels.close} <span aria-hidden>×</span>
            </button>
          </div>
          <div key={image.src} className="flex min-h-0 flex-1 overflow-auto md:px-5">
            <picture className="contents">
              <img
                src={`${image.src}.webp`}
                width={image.width}
                height={image.height}
                alt={image.alt}
                className={
                  isDrawing
                    ? "m-auto h-auto w-[1000px] max-w-none bg-white md:max-h-full md:w-auto md:max-w-full md:object-contain"
                    : "m-auto h-auto max-h-full w-auto max-w-full object-contain"
                }
              />
            </picture>
          </div>
          <div className="flex items-center justify-between gap-4 px-5 py-4 text-[13px]">
            <button
              type="button"
              onClick={() => step(-1)}
              aria-label={labels.previousImage}
              className={`px-3 py-1 text-xl hover:opacity-70 ${images.length < 2 ? "invisible" : ""}`}
            >
              ←
            </button>
            <p className="text-center text-paper/80">{image.caption ?? image.alt}</p>
            <button
              type="button"
              onClick={() => step(1)}
              aria-label={labels.nextImage}
              className={`px-3 py-1 text-xl hover:opacity-70 ${images.length < 2 ? "invisible" : ""}`}
            >
              →
            </button>
          </div>
        </div>
      )}
    </dialog>
  );
}

/** Обложка, описание проекта (children), остальные ракурсы сеткой и чертёж отдельным блоком. */
export function ProjectGallery({ images, drawing, children }: Pick<Project, "images" | "drawing"> & { children: ReactNode }) {
  const [index, setIndex] = useState<number | null>(null);
  const all: ProjectImage[] = drawing ? [...images, drawing] : images;
  const [cover, ...rest] = images;

  return (
    <>
      <ZoomButton image={cover} onOpen={() => setIndex(0)}>
        <ProjectPicture image={cover} priority sizes="(min-width: 1248px) 1200px, 100vw" className="h-auto w-full" />
      </ZoomButton>

      {children}

      {rest.length > 0 && (
        <div className="grid gap-4 md:grid-cols-2 md:gap-6">
          {rest.map((image, i) => (
            <div key={image.src} className={image.wide ? "md:col-span-2" : ""}>
              <ZoomButton image={image} onOpen={() => setIndex(i + 1)}>
                <ProjectPicture
                  image={image}
                  sizes={image.wide ? "(min-width: 1248px) 1200px, 100vw" : "(min-width: 768px) 600px, 100vw"}
                  className={
                    image.wide
                      ? "h-auto w-full"
                      : "aspect-3/2 w-full object-cover transition-transform duration-700 group-hover:scale-[1.02]"
                  }
                />
              </ZoomButton>
            </div>
          ))}
        </div>
      )}

      {drawing && (
        <section className="mt-14 lg:mt-20">
          <h2 className="font-serif text-3xl md:text-4xl">{drawing.title}</h2>
          <figure className="mt-8">
            <ZoomButton image={drawing} onOpen={() => setIndex(images.length)}>
              <ProjectPicture
                image={drawing}
                sizes="(min-width: 1248px) 1200px, 100vw"
                className="h-auto w-full border border-line bg-white"
              />
            </ZoomButton>
            <figcaption className="mt-3 text-[13px] text-moss">{drawing.caption}</figcaption>
          </figure>
        </section>
      )}

      <Lightbox images={all} drawingIndex={drawing ? images.length : -1} index={index} onChange={setIndex} />
    </>
  );
}

/** Одиночный чертёж с просмотром на весь экран. */
export function ZoomableDrawing({ image }: { image: ProjectImage }) {
  const [index, setIndex] = useState<number | null>(null);
  return (
    <figure>
      <ZoomButton image={image} onOpen={() => setIndex(0)}>
        <ProjectPicture image={image} sizes="(min-width: 1248px) 1200px, 100vw" className="h-auto w-full bg-white" />
      </ZoomButton>
      <figcaption className="mt-3 text-[13px] leading-relaxed text-moss">{image.caption}</figcaption>
      <Lightbox images={[image]} drawingIndex={0} index={index} onChange={setIndex} />
    </figure>
  );
}

/** Компактная пара «Было / Стало». По клику обе картинки открываются на весь экран. */
export function BeforeAfterPair({
  before,
  after,
  fit = "cover",
  focus = "center",
  labels: pairLabels = ["Было", "Стало"],
}: {
  before: ProjectImage;
  after: ProjectImage;
  fit?: "cover" | "contain";
  focus?: string;
  labels?: [string, string];
}) {
  const [index, setIndex] = useState<number | null>(null);
  const images = [before, after];
  const tile = (image: ProjectImage, i: number, label: string) => (
    <div className="relative aspect-[3/4] overflow-hidden bg-white">
      <ZoomButton image={image} onOpen={() => setIndex(i)}>
        <ProjectPicture
          image={image}
          sizes="(min-width: 768px) 200px, 50vw"
          className={`aspect-[3/4] h-full w-full transition-transform duration-500 group-hover:scale-[1.03] ${
            fit === "cover" ? "object-cover [object-position:var(--focus)]" : "object-contain p-1"
          }`}
        />
      </ZoomButton>
      <span className="pointer-events-none absolute top-2 left-2 bg-paper/90 px-2 py-0.5 text-[11px] tracking-wide text-ink">
        {label}
      </span>
    </div>
  );
  return (
    <div className="grid grid-cols-2 gap-2" style={{ ["--focus" as string]: focus }}>
      {tile(before, 0, pairLabels[0])}
      {tile(after, 1, pairLabels[1])}
      <Lightbox images={images} drawingIndex={-1} index={index} onChange={setIndex} />
    </div>
  );
}

/** Группа интерьеров: широкие кадры в две колонки, вертикальные — в ряд. Всё открывается на весь экран. */
export function InteriorGroup({ title, wide, tall }: { title: string; wide: ProjectImage[]; tall: ProjectImage[] }) {
  const [index, setIndex] = useState<number | null>(null);
  const all = [...wide, ...tall];
  const tile = (image: ProjectImage, i: number, ratio: string, sizes: string) => (
    <figure key={image.src}>
      <ZoomButton image={image} onOpen={() => setIndex(i)}>
        <ProjectPicture
          image={image}
          sizes={sizes}
          className={`${ratio} w-full object-cover transition-transform duration-700 group-hover:scale-[1.02]`}
        />
      </ZoomButton>
      <figcaption className="mt-2 text-[13px] leading-relaxed text-moss">{image.caption}</figcaption>
    </figure>
  );
  return (
    <div>
      <h3 className="font-serif text-2xl md:text-3xl">{title}</h3>
      <div className="mt-6 grid gap-x-4 gap-y-6 md:grid-cols-2">
        {wide.map((image, i) => (
          <div key={image.src} className={wide.length % 2 === 1 && i === 0 ? "md:col-span-2" : ""}>
            {tile(
              image,
              i,
              wide.length % 2 === 1 && i === 0 ? "aspect-[2/1]" : "aspect-3/2",
              wide.length % 2 === 1 && i === 0 ? "(min-width: 1248px) 1200px, 100vw" : "(min-width: 768px) 600px, 100vw",
            )}
          </div>
        ))}
      </div>
      {tall.length > 0 && (
        <div className="mt-6 grid grid-cols-2 gap-x-4 gap-y-6 md:grid-cols-4">
          {tall.map((image, i) => tile(image, wide.length + i, "aspect-[9/16]", "(min-width: 768px) 300px, 50vw"))}
        </div>
      )}
      <Lightbox images={all} drawingIndex={-1} index={index} onChange={setIndex} />
    </div>
  );
}

export type Album = {
  num: string;
  title: string;
  question: string;
  text: string;
  pagesLabel: string;
  cover: ProjectImage;
  pages: ProjectImage[];
};

/** Три альбома: обложки как печатные издания, по клику — листание страниц на весь экран. */
export function AlbumShelf({ albums, openLabel }: { albums: Album[]; openLabel: string }) {
  const [open, setOpen] = useState<{ album: number; page: number | null }>({ album: 0, page: null });
  return (
    <>
      <ul className="grid gap-12 md:grid-cols-3 md:gap-8">
        {albums.map((a, i) => (
          <li key={a.num} className="flex flex-col">
            <button
              type="button"
              onClick={() => setOpen({ album: i, page: 0 })}
              aria-label={`${openLabel}: ${a.title}`}
              className="group block cursor-zoom-in focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-forest"
            >
              <ProjectPicture
                image={a.cover}
                sizes="(min-width: 768px) 400px, 100vw"
                className="h-auto w-full shadow-[0_18px_30px_-12px_rgba(40,35,25,0.45),0_2px_6px_rgba(40,35,25,0.18)] transition-transform duration-500 group-hover:-translate-y-1.5"
              />
            </button>
            <p className="mt-8 border-b border-line pb-3 text-sm tracking-[0.15em] text-moss">{a.num}</p>
            <h3 className="mt-4 font-serif text-2xl">{a.title}</h3>
            <p className="mt-2 font-serif text-lg text-moss italic">{a.question}</p>
            <p className="mt-3 text-moss">{a.text}</p>
            <div className="mt-auto flex items-center justify-between gap-4 pt-6 text-[13px]">
              <span className="text-moss">{a.pagesLabel}</span>
              <button
                type="button"
                onClick={() => setOpen({ album: i, page: 0 })}
                className="inline-flex items-center gap-2 border-b border-current pb-1 font-medium hover:opacity-60"
              >
                {openLabel} <span aria-hidden>↗</span>
              </button>
            </div>
          </li>
        ))}
      </ul>
      <Lightbox
        images={albums[open.album].pages}
        drawingIndex="all"
        index={open.page}
        onChange={(page) => setOpen((o) => ({ ...o, page }))}
      />
    </>
  );
}
