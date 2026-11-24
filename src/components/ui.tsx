import Link from "next/link";
import type { ReactNode } from "react";

export function Eyebrow({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <span className={`eyebrow ${className}`}>{children}</span>;
}

export function Heading({
  lines,
  as: Tag = "h2",
  className = "",
}: {
  lines: string[] | string;
  as?: "h1" | "h2" | "h3";
  className?: string;
}) {
  const parts = Array.isArray(lines) ? lines : [lines];
  return (
    <Tag className={`font-serif font-normal leading-[1.08] tracking-[-0.02em] ${className}`}>
      {parts.map((line, i) => (
        <span key={i} className="block">
          {line}
        </span>
      ))}
    </Tag>
  );
}

type ButtonProps = { href: string; children: ReactNode; variant?: "solid" | "outline"; className?: string };

export function Button({ href, children, variant = "solid", className = "" }: ButtonProps) {
  const base =
    "inline-flex items-center gap-3 px-6 py-3.5 text-[13px] font-medium tracking-wide transition-colors";
  const styles =
    variant === "solid"
      ? "bg-forest text-paper hover:bg-moss"
      : "border border-ink/40 text-ink hover:border-ink";
  return (
    <Link href={href} className={`${base} ${styles} ${className}`}>
      {children}
      <span aria-hidden>→</span>
    </Link>
  );
}

export function TextLink({ href, children, className = "" }: { href: string; children: ReactNode; className?: string }) {
  return (
    <Link
      href={href}
      className={`inline-flex items-center gap-2 border-b border-current pb-1 text-[13px] font-medium hover:opacity-60 ${className}`}
    >
      {children}
      <span aria-hidden>→</span>
    </Link>
  );
}

export type Tone = "stone" | "interior" | "art" | "forest" | "bloom";

const tones: Record<Tone, string> = {
  stone: "from-[#dcd3c3] via-[#c9bfae] to-[#aba290]",
  interior: "from-[#d4c9b6] via-[#b9ab96] to-[#8d8371]",
  art: "from-[#c9b9a0] via-[#a3a893] to-[#6f7c6d]",
  forest: "from-[#59645d] via-[#3f4b44] to-[#28362e]",
  bloom: "from-[#ead8d1] via-[#dcc4ba] to-[#bd9f94]",
};

/** Временная плашка вместо фотографии. Заменить реальными изображениями. */
export function Placeholder({ tone = "stone", label, className = "" }: { tone?: Tone; label?: string; className?: string }) {
  return (
    <div
      className={`relative overflow-hidden bg-linear-to-br ${tones[tone]} ${className}`}
      role="img"
      aria-label={label ?? "Изображение"}
    >
      {label && (
        <span className="absolute bottom-4 left-4 text-[10px] uppercase tracking-[0.2em] text-paper/80">{label}</span>
      )}
    </div>
  );
}
