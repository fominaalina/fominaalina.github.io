import Link from "next/link";
import { languages, nav, site } from "@/content/ru";
import { MobileNav } from "./MobileNav";

export function Header() {
  return (
    <header className="relative border-b border-line">
      <div className="container-site flex h-20 items-center justify-between gap-6">
        <Link href="/" className="font-serif text-lg uppercase tracking-[0.2em] whitespace-nowrap">
          {site.name}
        </Link>
        <nav aria-label="Основная навигация" className="hidden xl:block">
          <ul className="flex items-center gap-6 text-[13px] whitespace-nowrap">
            {nav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} title={item.note} className="hover:opacity-60">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="hidden items-center gap-2 text-[11px] tracking-[0.15em] text-moss xl:flex" aria-label="Язык">
          {languages.map((lang, i) => (
            <span key={lang.code} className="flex items-center gap-2">
              {i > 0 && <span aria-hidden>/</span>}
              {lang.available ? (
                <Link href={lang.href} className="text-ink">
                  {lang.label}
                </Link>
              ) : (
                <span title="Скоро">{lang.label}</span>
              )}
            </span>
          ))}
        </div>
        <MobileNav items={nav} />
      </div>
    </header>
  );
}
