import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { POSTS, type Block } from "@/lib/posts";
import { APP_URL } from "@/components/Header";

export function generateStaticParams() {
  return POSTS.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = POSTS.find((p) => p.slug === slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.description,
    alternates: { canonical: `/post/${post.slug}` },
  };
}

function RenderBlock({ block }: { block: Block }) {
  switch (block.t) {
    case "h2":
      return (
        <h2 className="mt-8 font-display text-2xl font-bold text-terra-dark">
          {block.text}
        </h2>
      );
    case "ul":
      return (
        <ul className="mt-3 list-disc space-y-2 pl-5 leading-relaxed text-ink/90">
          {block.items.map((item, i) => (
            <li key={i}>{item}</li>
          ))}
        </ul>
      );
    case "ol":
      return (
        <ol className="mt-3 list-decimal space-y-2 pl-5 leading-relaxed text-ink/90">
          {block.items.map((item, i) => (
            <li key={i}>{item}</li>
          ))}
        </ol>
      );
    case "note":
      return (
        <p className="mt-6 rounded-xl bg-terra-soft p-4 text-sm italic leading-relaxed text-ink/90">
          {block.text}
        </p>
      );
    case "linkp":
      return (
        <p className="mt-4 leading-relaxed text-ink/90">
          {block.before}
          <a
            href={block.href}
            target="_blank"
            rel="noreferrer"
            className="font-semibold text-terra-dark underline underline-offset-2"
          >
            {block.label}
          </a>
          {block.after}
        </p>
      );
    default:
      return <p className="mt-4 leading-relaxed text-ink/90">{block.text}</p>;
  }
}

export default async function PostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = POSTS.find((p) => p.slug === slug);
  if (!post) notFound();

  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
      <p className="text-sm">
        <Link
          href="/blog"
          className="font-semibold text-terra-dark underline underline-offset-2"
        >
          ← All posts
        </Link>
      </p>
      <h1 className="mt-3 font-display text-3xl font-bold tracking-tight text-terra-dark sm:text-4xl">
        {post.title.replace(/ \| Geddit$/, "")}
      </h1>
      <p className="mt-2 text-sm text-muted">Published {post.published}</p>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={`/blog/${post.slug}.jpg`}
        alt=""
        className="mt-6 w-full rounded-2xl border border-line"
      />
      <div>
        {post.blocks.map((block, i) => (
          <RenderBlock key={i} block={block} />
        ))}
      </div>
      {!post.pending && (
        <p className="mt-10 rounded-2xl border border-line bg-card p-6 leading-relaxed text-ink/90">
          Have a problem of your own?{" "}
          <a
            href={APP_URL}
            className="font-semibold text-terra-dark underline underline-offset-2"
          >
            Start with the free questionnaire
          </a>{" "}
          and decide whether a CAD $15 one-time Quick Plan would help you
          organize your next steps.
        </p>
      )}
    </div>
  );
}
