import type { Metadata } from "next";
import Link from "next/link";
import { APP_URL } from "@/components/Header";
import { StartButton } from "@/components/Pages";

export const metadata: Metadata = {
  title: "Geddit | Practical Help for Everyday Problems in BC",
  description:
    "Got a problem? Get a plan. Geddit offers practical problem-solving guides for everyday problems in BC. Get started for free, or choose a personalized action plan for just $15 CAD.",
  alternates: { canonical: "/" },
};

const CATEGORIES = [
  {
    href: "/home-property",
    name: "Home & Property",
    blurb: "Contractors, renovations, repairs, warranties and property problems.",
  },
  {
    href: "/auto",
    name: "Auto",
    blurb: "Repairs, dealerships, warranties and used vehicle purchases.",
  },
  {
    href: "/consumer",
    name: "Consumer",
    blurb: "Refunds, defective products, subscriptions and service disputes.",
  },
  {
    href: "/work",
    name: "Work",
    blurb: "Workplace documentation, meetings and difficult situations.",
  },
  {
    href: "/renting",
    name: "Renting",
    blurb: "Moving, repairs, deposits and landlord/tenant problems.",
  },
];

const PROBLEMS = [
  {
    href: "/contractor-deposit-disappeared",
    name: "Contractor took your deposit and disappeared?",
    text: "Freeze the record, one written demand, card dispute, and where a money claim goes in BC.",
  },
  {
    href: "/icbc-says-im-at-fault",
    name: "ICBC says you're at fault, but you're not?",
    text: "How to dispute a responsibility assessment, and the two 90-day deadlines to calendar.",
  },
  {
    href: "/dealer-undisclosed-accident-bc",
    name: "Dealer didn't disclose the car's accident damage?",
    text: "BC's $2,000 disclosure rule, the documents to compare, and the Vehicle Sales Authority route.",
  },
  {
    href: "/final-paycheque-not-arrived-bc",
    name: "Fired and your final paycheque hasn't arrived?",
    text: "In BC, wages owing are generally due within 48 hours when the employer ends the job.",
  },
  {
    href: "/subscription-renewed-without-warning-bc",
    name: "Subscription auto-renewed without warning?",
    text: "BC's August 2026 auto-renewal rules, 60-day terms, cancellation and pro-rated refunds.",
  },
  {
    href: "/furnace-contract-at-my-door-bc",
    name: "Signed a furnace contract at your door?",
    text: "BC's August 2026 direct-sales ban, the narrow exceptions, and 10-day cancellation.",
  },
  {
    href: "/post/getting-security-deposit-back-bc",
    name: "Waiting on your security deposit?",
    text: "How long a BC landlord has to return it, and the forwarding address that starts the 15-day clock.",
  },
  {
    href: "/post/renting-a-room-bc-rights-before-moving-in",
    name: "Renting a room or signing a roommate agreement?",
    text: "When BC tenancy law applies, how deposits and notice work, and what to put in writing.",
  },
];

const STEPS = [
  {
    n: "01",
    name: "Understand",
    text: "Make sense of what's happening.",
  },
  {
    n: "02",
    name: "Gather",
    text: "Identify the information and documents that matter.",
  },
  {
    n: "03",
    name: "Document",
    text: "Create a clear record of what happened.",
  },
  {
    n: "04",
    name: "Prepare",
    text: "Get ready for conversations, decisions or next steps.",
  },
  {
    n: "05",
    name: "Move Forward",
    text: "Know what you can do next and when outside help may be appropriate.",
  },
];

const PREVENTION = [
  {
    href: "/hiring-a-contractor",
    name: "Hiring a Contractor",
    text: "Know what to check, ask and document before the work begins.",
  },
  {
    href: "/buying-a-used-vehicle",
    name: "Buying a Used Vehicle",
    text: "Know what to inspect, verify and ask before you buy.",
  },
  {
    href: "/signing-an-agreement",
    name: "Signing an Agreement",
    text: "Know what information to review and questions to ask before committing.",
  },
  {
    href: "/moving-out",
    name: "Moving Out",
    text: "Document the condition, organize your records and prepare before handing over the keys.",
  },
];

export default function Home() {
  return (
    <div>
      <section className="bg-navy">
        <div className="mx-auto max-w-5xl px-4 pb-14 pt-14 text-center sm:px-6 sm:pt-20">
          <h1 className="font-display text-4xl font-extrabold uppercase tracking-tight text-white sm:text-6xl">
            Got a problem? Get a plan.
          </h1>
          <p className="mx-auto mt-5 max-w-2xl leading-relaxed text-white/85">
            Not sure what to do next? Geddit offers practical problem-solving
            guides to help you understand your situation, explore your options,
            and move forward with confidence. Get started for free, or choose a
            personalized action plan for just $15 CAD.
          </p>
          <div className="mt-7">
            <StartButton label="Tell Geddit what's happening" />
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-5xl px-4 sm:px-6">

      <section className="mt-8 rounded-2xl border border-line bg-terra-soft p-6 sm:p-8">
        <h2 className="font-display text-2xl font-bold text-terra-dark">
          What&apos;s going on?
        </h2>
        <p className="mt-3 leading-relaxed text-ink/90">
          You don&apos;t need to know the right terminology. Just tell Geddit
          what you&apos;re dealing with.
        </p>
        <p className="mt-3 leading-relaxed text-ink/90">
          Tell Geddit what&apos;s happening by answering a few simple
          questions. We&apos;ll help you organize the details and understand
          your next steps. Getting started is free, and you can decide whether
          to purchase a personalized action plan for $15 CAD.
        </p>
        <p className="mt-5 font-semibold">Examples:</p>
        <ul className="mt-2 space-y-2 leading-relaxed text-ink/90">
          <li>“My contractor stopped working halfway through my renovation...”</li>
          <li>“My mechanic says I need another $3,000 in repairs...”</li>
          <li>“A company won&apos;t give me a refund...”</li>
        </ul>
      </section>

      <section className="mt-10">
        <h2 className="font-display text-2xl font-bold text-terra-dark">
          What can Geddit help with?
        </h2>
        <p className="mt-3 leading-relaxed text-ink/90">
          Everyday problems don&apos;t always come with obvious answers. Start
          with the area that best matches what&apos;s going on.
        </p>
        <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {CATEGORIES.map((c) => (
            <Link
              key={c.href}
              href={c.href}
              className="rounded-2xl border border-line bg-card p-5 hover:border-terra"
            >
              <h3 className="font-display text-lg font-bold text-terra-dark">
                {c.name}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{c.blurb}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="mt-12">
        <h2 className="font-display text-2xl font-bold text-terra-dark">
          Specific problems, step by step
        </h2>
        <p className="mt-3 leading-relaxed text-ink/90">
          Plain-language BC guides for the situations people actually search
          for, with the deadlines, documents and next steps in order.
        </p>
        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          {PROBLEMS.map((p) => (
            <Link
              key={p.href}
              href={p.href}
              className="rounded-2xl border border-line bg-card p-5 hover:border-terra"
            >
              <h3 className="font-display text-lg font-bold text-terra-dark">
                {p.name}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{p.text}</p>
            </Link>
          ))}
        </div>
        <p className="mt-4">
          <Link
            href="/blog"
            className="font-semibold text-terra-dark underline underline-offset-2"
          >
            All articles and guides
          </Link>
        </p>
      </section>

      <section className="mt-12">
        <h2 className="font-display text-2xl font-bold text-terra-dark">
          Information is everywhere. Clarity isn&apos;t.
        </h2>
        <p className="mt-3 max-w-3xl leading-relaxed text-ink/90">
          You can find thousands of answers online. The hard part is figuring
          out what applies to your situation, what information matters, and
          what you should do next.
        </p>
        <p className="mt-3 font-semibold">Geddit turns information into a practical plan.</p>
        <ol className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {STEPS.map((s) => (
            <li key={s.n} className="rounded-2xl border border-line bg-card p-5">
              <p className="text-sm font-bold text-terra">{s.n}</p>
              <h3 className="mt-1 font-display text-base font-bold text-terra-dark">
                {s.name}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{s.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="mt-12">
        <h2 className="font-display text-2xl font-bold text-terra-dark">
          Don&apos;t have a problem yet? Keep it that way.
        </h2>
        <p className="mt-3 leading-relaxed text-ink/90">
          Some problems are easier to prevent than solve. Geddit can help you
          prepare before making an important decision.
        </p>
        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          {PREVENTION.map((p) => (
            <Link
              key={p.href}
              href={p.href}
              className="rounded-2xl border border-line bg-card p-5 hover:border-terra"
            >
              <h3 className="font-display text-lg font-bold text-terra-dark">
                {p.name}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{p.text}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="mt-12 rounded-2xl border border-line bg-card p-6 sm:p-8">
        <h2 className="font-display text-2xl font-bold text-terra-dark">
          You&apos;re still in control.
        </h2>
        <p className="mt-3 leading-relaxed text-ink/90">
          Geddit helps you understand your situation, organize the information
          that matters, and prepare for what comes next.
        </p>
        <p className="mt-3 leading-relaxed text-ink/90">
          You make the decisions. Geddit helps you get there prepared.
        </p>
        <div className="mt-5 grid gap-4 sm:grid-cols-3">
          <div>
            <h3 className="font-display font-bold text-terra-dark">Understand</h3>
            <p className="mt-1 text-sm leading-relaxed text-muted">
              Get clear, plain-language information about the situation
              you&apos;re dealing with.
            </p>
          </div>
          <div>
            <h3 className="font-display font-bold text-terra-dark">Prepare</h3>
            <p className="mt-1 text-sm leading-relaxed text-muted">
              Organize your documents, questions and important details before
              taking action.
            </p>
          </div>
          <div>
            <h3 className="font-display font-bold text-terra-dark">
              Get help when you need it
            </h3>
            <p className="mt-1 text-sm leading-relaxed text-muted">
              Know when your situation may benefit from qualified professional
              assistance.
            </p>
          </div>
        </div>
        <p className="mt-5 text-sm text-muted">
          Geddit provides general information and practical tools. It does not
          provide legal, financial or other professional advice.
        </p>
      </section>

      <section className="mt-12 text-center">
        <h2 className="font-display text-3xl font-bold text-terra-dark">
          Got a problem?
        </h2>
        <p className="mt-2 font-semibold">
          Let&apos;s figure out what to do next.
        </p>
        <p className="mt-2 text-muted">
          Tell Geddit what&apos;s going on and start building your plan.
        </p>
        <div className="mt-6">
          <StartButton />
        </div>
      </section>

      <section className="mt-12">
        <h2 className="text-center font-display text-2xl font-bold text-terra-dark">
          Simple, practical help when you need it.
        </h2>
        <p className="mt-2 text-center text-sm font-semibold uppercase tracking-wider text-muted">
          Choose your Geddit plan
        </p>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          <div className="rounded-2xl border border-line bg-card p-6">
            <h3 className="font-display text-lg font-bold text-terra-dark">
              Free Start — $0
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              Complete the questionnaire for free, then decide whether to buy a
              CAD $15 one-time Quick Plan. A personalized plan is available
              after payment.
            </p>
            <a
              href={APP_URL}
              className="mt-4 inline-block font-semibold text-terra-dark underline underline-offset-2"
            >
              Start free
            </a>
          </div>
          <div className="rounded-2xl bg-navy p-6">
            <h3 className="font-display text-lg font-bold text-white">
              Quick Plan — CAD $15 one-time
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-white/75">
              A practical action plan with clear next steps, useful resources,
              an editable message and a downloadable checklist.
            </p>
            <a
              href={APP_URL}
              className="mt-4 inline-block font-semibold text-white underline underline-offset-2"
            >
              Get the Quick Plan
            </a>
          </div>
          <div className="rounded-2xl border border-line bg-card p-6">
            <h3 className="font-display text-lg font-bold text-terra-dark">
              Complete Package — Planned CAD $39
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              A step-by-step guide with checklists, templates and scripts, plus
              relevant resources for your problem category. Coming soon; not
              available to purchase.
            </p>
          </div>
        </div>
      </section>
      </div>
    </div>
  );
}
