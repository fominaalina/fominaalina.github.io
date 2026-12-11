import type { Metadata } from "next";
import { InquiryCard } from "@/components/InquiryCard";
import { Eyebrow, Heading } from "@/components/ui";
import { pages } from "@/content/ru";

const page = pages["contact"];

export const metadata: Metadata = { title: page.title, description: page.lead };

export default function Page() {
  return (
    <main className="container-site py-16 lg:py-24">
      <Eyebrow>{page.eyebrow}</Eyebrow>
      <Heading as="h1" lines={page.title} className="mt-6 max-w-3xl text-4xl md:text-5xl xl:text-6xl" />
      <p className="mt-8 max-w-xl text-moss">{page.lead}</p>
      <div className="mt-12 lg:mt-16">
        <InquiryCard topic="general" />
      </div>
    </main>
  );
}
