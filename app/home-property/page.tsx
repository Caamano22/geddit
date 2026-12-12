import type { Metadata } from "next";
import { CATEGORIES } from "@/lib/content";
import { CategoryPage } from "@/components/Pages";

const category = CATEGORIES.find((c) => c.slug === "home-property")!;

export const metadata: Metadata = {
  title: category.title,
  description: category.description,
  alternates: { canonical: `/${category.slug}` },
};

export default function Page() {
  return <CategoryPage category={category} />;
}
