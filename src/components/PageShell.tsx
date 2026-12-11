import { Eyebrow, Heading } from "@/components/ui";
import type { PageContent } from "@/content/ru";

/** Список запланированных блоков страницы. */
export function PlannedBlocks({ blocks }: { blocks: string[] }) {
  return (
    <ol className="mt-16 grid gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
      {blocks.map((block, i) => (
        <li key={block} className="bg-paper p-6">
          <span className="eyebrow">{String(i + 1).padStart(2, "0")}</span>
          <h2 className="mt-3 font-serif text-xl">{block}</h2>
          <p className="mt-2 text-xs text-moss">Раздел в разработке</p>
        </li>
      ))}
    </ol>
  );
}

/** Каркас внутренней страницы: заголовок, лид и список запланированных блоков. */
export function PageShell({ page }: { page: PageContent }) {
  return (
    <main className="container-site py-16 lg:py-24">
      <Eyebrow>{page.eyebrow}</Eyebrow>
      <Heading as="h1" lines={page.title} className="mt-6 max-w-3xl text-4xl md:text-5xl xl:text-6xl" />
      <p className="mt-8 max-w-xl text-moss">{page.lead}</p>
      <PlannedBlocks blocks={page.blocks} />
    </main>
  );
}
