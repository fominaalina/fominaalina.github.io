import type { Metadata } from "next";
import Link from "next/link";
import { Button, Eyebrow, Heading } from "@/components/ui";
import { nav, notFound } from "@/content/ru";

export const metadata: Metadata = { title: notFound.title };

/**
 * Страница 404. При статическом экспорте собирается в out/404.html,
 * GitHub Pages отдаёт её на любой несуществующий адрес, в том числе на ссылки со старого сайта.
 */
export default function NotFound() {
  const links = nav.filter((item) => item.href !== "/");

  return (
    <main className="container-site grid gap-12 py-20 lg:grid-cols-[1.2fr_1fr] lg:items-end lg:py-32">
      <div>
        <Eyebrow>{notFound.eyebrow}</Eyebrow>
        <p aria-hidden className="mt-6 font-serif text-[7rem] leading-none text-sand md:text-[10rem]">
          404
        </p>
        <Heading as="h1" lines={notFound.heading} className="mt-6 text-4xl md:text-5xl" />
        <p className="mt-6 max-w-md text-moss">{notFound.text}</p>
        <Button href="/" className="mt-10">
          {notFound.cta}
        </Button>
      </div>
      <nav aria-label={notFound.sectionsLabel} className="border-t border-line pt-8 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-10">
        <span className="eyebrow">{notFound.sectionsLabel}</span>
        <ul className="mt-6 space-y-3 font-serif text-xl">
          {links.map((item) => (
            <li key={item.href}>
              <Link href={item.href} className="hover:opacity-60">
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </main>
  );
}
