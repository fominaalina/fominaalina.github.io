import Link from "next/link";
import { nav, site } from "@/content/ru";

export function Footer() {
  return (
    <footer className="border-t border-line bg-paper-deep">
      <div className="container-site flex flex-col gap-8 py-12 text-[12px] text-moss md:flex-row md:items-start md:justify-between">
        <div>
          <Link href="/" className="font-serif text-base uppercase tracking-[0.2em] text-ink">
            {site.name}
          </Link>
          <p className="mt-2">Архитектура · Арт-терапия · Property Potential</p>
        </div>
        <ul className="grid grid-cols-2 gap-x-10 gap-y-2">
          {nav.slice(1).map((item) => (
            <li key={item.href}>
              <Link href={item.href} className="hover:text-ink">
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
        <div className="flex flex-col gap-2">
          <Link href="/impressum/" className="hover:text-ink">
            Impressum
          </Link>
          <Link href="/privacy/" className="hover:text-ink">
            Datenschutz
          </Link>
          <span>
            © {new Date().getFullYear()} {site.name}
          </span>
        </div>
      </div>
    </footer>
  );
}
