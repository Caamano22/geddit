import type { Metadata } from "next";
import Link from "next/link";
import { VideoPlayer } from "@/components/VideoPlayer";

export const metadata: Metadata = {
  title: "Geddit Videos — Situation Shorts | Geddit",
  description:
    "Short Geddit videos that walk through everyday problems in BC — what to check, what to gather, and what to do next.",
  alternates: { canonical: "/videos" },
};

const VIDEOS = [
  {
    slug: "furnace-contract-at-my-door-bc",
    title: "You signed a furnace contract at your door",
    description:
      "Signed for a furnace at your door in BC? Since August 1, 2026, most door-to-door furnace sales are banned, and a banned contract is not binding on you. But the date matters, because the ban is not retroactive, and narrow exceptions can apply. Other direct sales can generally be cancelled within 10 days after you receive your copy. Write down how contact started, and act in writing. Not binding does not guarantee a refund or free removal.",
    duration: "0:40",
    src: "/videos/furnace-contract-at-my-door-bc.mp4",
    poster: "/videos/furnace-contract-at-my-door-bc-poster.jpg",
    ctaHref: "/furnace-contract-at-my-door-bc",
    ctaLabel: "Read the furnace contract guide",
  },
  {
    slug: "subscription-renewed-without-warning-bc",
    title: "Your subscription renewed without warning",
    description:
      "BC changed the auto-renewal rules on August 1, 2026, and the date of your contract decides a lot. A renewal term of 60 days or less needs no 30-to-60-day advance warning, but the contract must let you cancel the renewal at any time without charge or other penalty. A term over 60 days needs notice 30 to 60 days before the renewal date, and cancelling after a longer renewal generally means a pro-rated refund for the unused part, not a guaranteed full refund. Cancel in a way you can prove later.",
    duration: "0:40",
    src: "/videos/subscription-renewed-without-warning-bc.mp4",
    poster: "/videos/subscription-renewed-without-warning-bc-poster.jpg",
    ctaHref: "/subscription-renewed-without-warning-bc",
    ctaLabel: "Read the subscription renewal guide",
  },
  {
    slug: "final-paycheque-not-arrived-bc",
    title: "Your final pay still hasn't arrived",
    description:
      "You were fired in BC, and your final pay still hasn't arrived. Next payday is not the rule. If your employer ended the job, wages owing are due within 48 hours. If you quit, within 6 days. Final pay can include overtime, holiday pay, and unpaid vacation pay. Ask in writing, with your dates and numbers. Still not fixed? Former employees generally have six months to complain.",
    duration: "0:40",
    src: "/videos/final-paycheque-not-arrived-bc.mp4",
    poster: "/videos/final-paycheque-not-arrived-bc-poster.jpg",
    ctaHref: "/final-paycheque-not-arrived-bc",
    ctaLabel: "Read the final pay guide",
  },
  {
    slug: "dealer-undisclosed-accident-bc",
    title: "The dealer hid the car's accident history",
    description:
      "The dealer didn't tell you the car had been in an accident. Check the paperwork first. In BC, licensed dealers must disclose cumulative damage costing more than $2,000 to repair. Get the history report and an independent inspection, then write to the dealer. If that fails, complain to the Vehicle Sales Authority of BC (VSA). The compensation fund is a last resort, not a general refund.",
    duration: "0:40",
    src: "/videos/dealer-undisclosed-accident-bc.mp4",
    poster: "/videos/dealer-undisclosed-accident-bc-poster.jpg",
    ctaHref: "/dealer-undisclosed-accident-bc",
    ctaLabel: "Read the dealer accident guide",
  },
  {
    slug: "icbc-says-im-at-fault",
    title: "ICBC says you share the blame",
    description:
      "ICBC says you share the blame for a crash, but you do not agree. You have two clocks, not just an opinion. First, gather the evidence — dashcam video, witness details, photos and a simple diagram. ICBC must receive your written request for a detailed assessment within 90 days after the date of the CL281. If you still disagree, a Civil Resolution Tribunal claim must be made no more than 90 days after the date of the CL722. Count from the letter dates, not the day they arrived.",
    duration: "0:40",
    src: "/videos/icbc-says-im-at-fault.mp4",
    poster: "/videos/icbc-says-im-at-fault-poster.jpg",
    ctaHref: "/icbc-says-im-at-fault",
    ctaLabel: "Read the ICBC fault guide",
  },
  {
    slug: "contractor-deposit-disappeared",
    title: "Your contractor took the deposit and disappeared",
    description:
      "You paid a BC contractor, no work started, and now nobody answers. Do not send more money. Freeze the record — the contract, payment proof, messages and photos showing no work done — then send one written demand with a refund deadline, and complain to Consumer Protection BC if needed. For the money itself, the Civil Resolution Tribunal takes most claims up to $5,000 and Small Claims up to $35,000, and most civil claims in BC must be started within two years of discovery.",
    duration: "0:40",
    src: "/videos/contractor-deposit-disappeared.mp4",
    poster: "/videos/contractor-deposit-disappeared-poster.jpg",
    ctaHref: "/contractor-deposit-disappeared",
    ctaLabel: "Read the contractor deposit guide",
  },
];

export default function VideosPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
      <h1 className="font-display text-4xl font-bold tracking-tight text-terra-dark">
        Geddit situation videos
      </h1>
      <p className="mt-4 leading-relaxed text-ink/90">
        Quick walk-throughs of everyday problems in BC — a contractor who
        walked off, a deposit that never came back — and the first steps that
        help in each one. Each video also lives on the page it belongs to,
        next to the checklist or guide it explains.
      </p>
      <div className="mt-8 grid gap-4">
        {VIDEOS.map((v) => (
          <article
            key={v.slug}
            className="rounded-2xl border border-line bg-card p-5 sm:p-6"
          >
            <div className="flex flex-col gap-6 sm:flex-row sm:items-start">
              <div className="mx-auto w-full max-w-[260px] shrink-0 sm:mx-0">
                <VideoPlayer
                  src={v.src}
                  poster={v.poster}
                  label={`Video: ${v.title}`}
                />
              </div>
              <div>
                <p className="text-[13px] font-bold uppercase tracking-[0.12em] text-terra">
                  {v.duration}
                </p>
                <h2 className="mt-2 text-xl font-bold text-terra-dark">
                  {v.title}
                </h2>
                <p className="mt-2 text-[15px] leading-relaxed text-muted">
                  {v.description}
                </p>
                <p className="mt-4 text-sm">
                  <Link
                    href={v.ctaHref}
                    className="font-semibold text-terra-dark underline underline-offset-2"
                  >
                    {v.ctaLabel} →
                  </Link>
                </p>
              </div>
            </div>
          </article>
        ))}
      </div>
      <p className="mt-8 text-sm">
        <a
          href="https://www.youtube.com/@CaamoLabs"
          target="_blank"
          rel="noreferrer"
          className="font-semibold text-terra-dark underline underline-offset-2"
        >
          Watch the Caamo Labs channel on YouTube
        </a>
      </p>
      <p className="mt-6 leading-relaxed text-ink/90">
        The written guides are all here too: start with the{" "}
        <Link href="/blog" className="font-semibold text-terra-dark underline underline-offset-2">
          articles and helpful guides
        </Link>
        , or tell Geddit what&apos;s happening and get a plan.
      </p>
      <p className="mt-6 text-sm text-muted">
        General information only, not legal advice.
      </p>
    </div>
  );
}
