import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Geddit Videos — Situation Shorts | Geddit",
  description:
    "Short Geddit videos that walk through everyday problems in BC — what to check, what to gather, and what to do next.",
};

export default function VideosPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
      <h1 className="font-display text-4xl font-bold tracking-tight text-terra-dark">
        Geddit situation videos
      </h1>
      <p className="mt-4 leading-relaxed text-ink/90">
        Short videos are on the way: quick walk-throughs of everyday problems
        in BC — a landlord&apos;s notice, a contractor who walked off, a deposit
        that never came back — and the first steps that help in each one. Each
        video will also live on the page it belongs to, next to the checklist
        or guide it explains.
      </p>
      <div className="mt-8 rounded-2xl border border-dashed border-line bg-card p-8 text-center">
        <p className="font-display text-xl font-bold text-terra-dark">
          Videos are coming
        </p>
        <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-muted">
          The first Geddit situation Shorts are in production. When they&apos;re
          published, they&apos;ll appear here — no placeholders, just the real
          videos.
        </p>
        <p className="mt-4 text-sm">
          <a
            href="https://www.youtube.com/@CaamoLabs"
            target="_blank"
            rel="noreferrer"
            className="font-semibold text-terra-dark underline underline-offset-2"
          >
            Watch the Caamo Labs channel on YouTube
          </a>
        </p>
      </div>
      <p className="mt-8 leading-relaxed text-ink/90">
        Until then, the written guides are all here: start with the{" "}
        <Link href="/blog" className="font-semibold text-terra-dark underline underline-offset-2">
          articles and helpful guides
        </Link>
        , or tell Geddit what&apos;s happening and get a plan.
      </p>
    </div>
  );
}
