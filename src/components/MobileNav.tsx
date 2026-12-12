"use client";

import Link from "next/link";
import { useState } from "react";
import type { NavItem } from "@/content/ru";

export function MobileNav({ items }: { items: NavItem[] }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="xl:hidden">
      <button
        type="button"
        aria-expanded={open}
        aria-label={open ? "Закрыть меню" : "Открыть меню"}
        onClick={() => setOpen((v) => !v)}
        className="text-2xl leading-none"
      >
        {open ? "×" : "☰"}
      </button>
      {open && (
        <nav className="absolute inset-x-0 top-full z-20 border-b border-line bg-paper">
          <ul className="container-site flex flex-col gap-4 py-6 text-base">
            {items.map((item) => (
              <li key={item.href}>
                <Link href={item.href} onClick={() => setOpen(false)}>
                  {item.label}
                  {item.note && <span className="mt-0.5 block text-xs text-moss">{item.note}</span>}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </div>
  );
}
