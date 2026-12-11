import { Heading } from "@/components/ui";
import { inquiry } from "@/content/ru";

/** Плашка заявки под портфолио. Кликабельна целиком. */
export function InquiryCard() {
  return (
    <a
      href={inquiry.href}
      target="_blank"
      rel="noopener noreferrer"
      className="group grid gap-8 bg-forest p-8 text-paper transition-colors hover:bg-ink focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-forest md:p-12 lg:grid-cols-[1fr_1.2fr] lg:gap-16 lg:p-16"
    >
      <Heading lines={inquiry.title} className="text-3xl md:text-5xl" />
      <div>
        <div className="max-w-xl space-y-4 text-paper/85">
          {inquiry.text.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
        <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
          <span className="inline-flex items-center gap-3 bg-paper px-6 py-3.5 text-[13px] font-medium tracking-wide text-forest transition-colors group-hover:bg-sand">
            {inquiry.button}
            <span aria-hidden>→</span>
          </span>
          <span className="text-sm whitespace-nowrap text-paper/85">{inquiry.phone}</span>
        </div>
      </div>
    </a>
  );
}
