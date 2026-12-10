import type { Metadata } from "next";
import { CATEGORIES } from "@/lib/content";
import { CategoryPage } from "@/components/Pages";

const category = CATEGORIES.find((c) => c.slug === "consumer")!;

export const metadata: Metadata = { title: category.title };

export default function Page() {
  return <CategoryPage category={category} />;
}
