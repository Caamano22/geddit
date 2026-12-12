import type { MetadataRoute } from "next";
import { POSTS } from "@/lib/posts";

const SITE_URL = "https://www.geddit.ca";

// Fixed last-modified date so the sitemap prerenders statically.
const LAST_MODIFIED = "2026-12-11";

const ROUTES = [
  "",
  "/home-property",
  "/auto",
  "/consumer",
  "/work",
  "/renting",
  "/hiring-a-contractor",
  "/buying-a-used-vehicle",
  "/signing-an-agreement",
  "/moving-out",
  "/contractor-deposit-disappeared",
  "/icbc-says-im-at-fault",
  "/dealer-undisclosed-accident-bc",
  "/final-paycheque-not-arrived-bc",
  "/subscription-renewed-without-warning-bc",
  "/furnace-contract-at-my-door-bc",
  "/blog",
  "/videos",
  "/about-geddit",
  "/terms-of-use",
  "/disclaimer",
];

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...ROUTES.map((path) => ({
      url: `${SITE_URL}${path}`,
      lastModified: LAST_MODIFIED,
      changeFrequency: "monthly" as const,
      priority: path === "" ? 1 : 0.7,
    })),
    ...POSTS.map((post) => ({
      url: `${SITE_URL}/post/${post.slug}`,
      lastModified: LAST_MODIFIED,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
  ];
}
