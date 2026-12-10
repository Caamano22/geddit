import type { Metadata } from "next";
import { PREVENTION } from "@/lib/content";
import { PreventionPage } from "@/components/Pages";

const page = PREVENTION.find((p) => p.slug === "buying-a-used-vehicle")!;

export const metadata: Metadata = { title: page.title };

export default function Page() {
  return <PreventionPage page={page} />;
}
