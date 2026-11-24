import type { Metadata } from "next";
import { PageShell } from "@/components/PageShell";
import { pages } from "@/content/ru";

const page = pages["property-potential"];

export const metadata: Metadata = { title: page.title, description: page.lead };

export default function Page() {
  return <PageShell page={page} />;
}
