import type { ReactNode } from "react";
import { Heading } from "@/components/ui";
import { inquiry } from "@/content/ru";

const button =
  "inline-flex items-center justify-center gap-3 border border-forest px-6 py-4 font-medium transition-colors";

function Icon({ children }: { children: ReactNode }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 24 24"
      className="size-5 shrink-0"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {children}
    </svg>
  );
}

/** Плашка обращения: WhatsApp и почта. `topic` выбирает заготовку первого сообщения. */
export function InquiryCard({ topic = "project" }: { topic?: keyof typeof inquiry.links }) {
  const { title, text, whatsappLabel, emailLabel } = inquiry;
  const links = inquiry.links[topic];

  return (
    <section className="bg-paper-deep p-8 md:p-12 lg:p-16">
      <Heading lines={title} className="text-4xl md:text-5xl xl:text-6xl" />
      <p className="mt-6 text-moss md:text-lg">{text}</p>
      <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:flex-wrap">
        <a
          href={links.whatsapp}
          target="_blank"
          rel="noopener noreferrer"
          className={`${button} bg-forest text-paper hover:bg-moss`}
        >
          <Icon>
            <path d="M12 3.5a8.5 8 0 0 1 0 16c-1.4 0-2.7-.3-3.9-.9L4 19.8l1.1-3.6A7.7 7.7 0 0 1 3.5 11.5c0-4.4 3.8-8 8.5-8Z" />
          </Icon>
          {whatsappLabel}
        </a>
        <a href={links.email} className={`${button} bg-paper text-forest hover:bg-sand`}>
          <Icon>
            <rect x="3.5" y="5.5" width="17" height="13" rx="1.5" />
            <path d="m4 7 8 6 8-6" />
          </Icon>
          {emailLabel}
        </a>
      </div>
    </section>
  );
}
