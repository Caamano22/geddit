import type { Metadata } from "next";
import Link from "next/link";
import { POSTS } from "@/lib/posts";

export const metadata: Metadata = {
  title: "Articles & Helpful Guides | Geddit",
  description:
    "Geddit articles and helpful guides: practical, plain-language help for everyday problems in BC.",
  alternates: { canonical: "/blog" },
};

export default function BlogIndex() {
  const posts = POSTS.map((post, index) => ({ post, index }))
    .sort(
      (a, b) =>
        Date.parse(b.post.published) - Date.parse(a.post.published) ||
        a.index - b.index,
    )
    .map(({ post }) => post);

  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
      <h1 className="font-display text-4xl font-bold tracking-tight text-terra-dark">
        Articles &amp; Helpful Guides
      </h1>
      <h2 className="mt-8 font-display text-2xl font-bold text-terra-dark">
        All Posts
      </h2>
      <ul className="mt-5 space-y-4">
        {posts.map((post) => (
          <li
            key={post.slug}
            className="rounded-2xl border border-line bg-card p-6"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={`/blog/${post.slug}.jpg`}
              alt=""
              className="mb-4 w-full rounded-xl"
            />
            <p className="text-sm text-muted">
              {post.published}
              {post.pending ? " · Scheduled" : ""}
            </p>
            <h3 className="mt-1 font-display text-xl font-bold text-terra-dark">
              <Link href={`/post/${post.slug}`} className="hover:underline">
                {post.title.replace(/ \| Geddit$/, "")}
              </Link>
            </h3>
            <p className="mt-2 leading-relaxed text-ink/90">
              {post.description}
            </p>
          </li>
        ))}
      </ul>
    </div>
  );
}
