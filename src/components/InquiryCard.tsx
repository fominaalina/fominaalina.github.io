import { Heading } from "@/components/ui";
import { inquiry } from "@/content/ru";

/** Плашка обращения: WhatsApp и почта. `topic` выбирает заготовку первого сообщения. */
export function InquiryCard({ topic = "project" }: { topic?: keyof typeof inquiry.links }) {
  const { title, text, whatsappLabel, emailLabel } = inquiry;
  const links = inquiry.links[topic];

  return (
    <section className="bg-paper-deep p-8 md:p-12 lg:p-16">
      <Heading lines={title} className="text-4xl md:text-5xl xl:text-6xl" />
      <p className="mt-6 text-moss md:text-lg">{text}</p>
      <div className="mt-8 flex flex-col items-start gap-6">
        <a
          href={links.whatsapp}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-3 bg-forest px-6 py-4 font-medium text-paper transition-colors hover:bg-moss"
        >
          <svg aria-hidden viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round">
            <path d="M12 3.5a8.5 8 0 0 1 0 16c-1.4 0-2.7-.3-3.9-.9L4 19.8l1.1-3.6A7.7 7.7 0 0 1 3.5 11.5c0-4.4 3.8-8 8.5-8Z" />
          </svg>
          {whatsappLabel}
        </a>
        <a
          href={links.email}
          className="inline-flex items-center gap-2 border-b border-current pb-1 font-medium transition-opacity hover:opacity-60"
        >
          {emailLabel}
          <span aria-hidden>↗</span>
        </a>
      </div>
    </section>
  );
}
