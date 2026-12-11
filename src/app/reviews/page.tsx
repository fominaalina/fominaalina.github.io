import type { Metadata } from "next";
import { InquiryCard } from "@/components/InquiryCard";
import { Eyebrow, Heading } from "@/components/ui";
import { reviews, reviewsLabels, type Review } from "@/content/reviews.ru";
import { pages } from "@/content/ru";

const page = pages["reviews"];

export const metadata: Metadata = { title: page.title, description: page.lead };

function ReviewCard({ review }: { review: Review }) {
  const { name, role, photo, text, video } = review;

  return (
    <figure className="mb-6 break-inside-avoid border border-line p-6 md:p-8">
      <figcaption className="flex items-center gap-5">
        <picture className="contents">
          <img
            src={`/reviews/${photo}.webp`}
            alt=""
            width={96}
            height={96}
            loading="lazy"
            className="size-20 shrink-0 rounded-full object-cover grayscale md:size-24"
          />
        </picture>
        <div>
          <p className="font-serif text-xl leading-snug md:text-2xl">{name}</p>
          {role && <p className="mt-1 text-sm leading-snug text-moss">{role}</p>}
        </div>
      </figcaption>
      {text && (
        <blockquote className="mt-6 space-y-3 text-[15px] leading-relaxed">
          {text.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </blockquote>
      )}
      {video && (
        <a
          href={video}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-6 inline-flex items-center gap-2 border-b border-current pb-1 text-sm font-medium transition-opacity hover:opacity-60"
        >
          {reviewsLabels.video}
          <span aria-hidden>↗</span>
        </a>
      )}
    </figure>
  );
}

export default function Page() {
  return (
    <main className="container-site py-16 lg:py-24">
      <Eyebrow>{page.eyebrow}</Eyebrow>
      <Heading as="h1" lines={page.title} className="mt-6 max-w-3xl text-4xl md:text-5xl xl:text-6xl" />
      <p className="mt-8 max-w-xl text-moss">{page.lead}</p>
      <div className="mt-12 gap-6 lg:mt-16 lg:columns-2">
        {reviews.map((review) => (
          <ReviewCard key={review.photo} review={review} />
        ))}
      </div>
      <div className="mt-10 lg:mt-16">
        <InquiryCard />
      </div>
    </main>
  );
}
