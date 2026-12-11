import Link from "next/link";
import { APP_URL } from "@/components/Header";
import type { Category, Prevention } from "@/lib/content";

export function StartButton({ label = "Start My Problem" }: { label?: string }) {
  return (
    <a
      href={APP_URL}
      className="inline-block rounded-full bg-terra px-6 py-3 font-semibold text-white hover:bg-terra-dark"
    >
      {label}
    </a>
  );
}

export function CategoryPage({ category }: { category: Category }) {
  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
      {category.kicker && (
        <p className="text-xs font-bold uppercase tracking-widest text-terra">
          {category.kicker}
        </p>
      )}
      <h1 className="mt-2 font-display text-4xl font-bold tracking-tight text-terra-dark">
        {category.heading}
      </h1>
      {category.tagline && (
        <p className="mt-3 text-lg font-semibold">{category.tagline}</p>
      )}
      <p className="mt-4 leading-relaxed text-ink/90">{category.intro}</p>

      <section className="mt-8 rounded-2xl border border-line bg-card p-6">
        <h2 className="font-display text-xl font-bold text-terra-dark">
          {category.issuesHeading}
        </h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 leading-relaxed">
          {category.issues.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </section>

      <section className="mt-6 rounded-2xl border border-line bg-card p-6">
        <h2 className="font-display text-xl font-bold text-terra-dark">
          {category.gatherHeading}
        </h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 leading-relaxed">
          {category.gather.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </section>

      {category.problems && category.problems.length > 0 && (
        <section className="mt-6">
          <h2 className="font-display text-2xl font-bold text-terra-dark">
            Specific problems, step by step
          </h2>
          <div className="mt-4 space-y-4">
            {category.problems.map((problem) => (
              <Link
                key={problem.href}
                href={problem.href}
                className="block rounded-2xl border border-line bg-card p-6 hover:border-terra"
              >
                <span className="font-display text-lg font-bold text-terra-dark">
                  {problem.label}
                </span>
                <span className="mt-2 block leading-relaxed text-ink/90">
                  {problem.blurb}
                </span>
              </Link>
            ))}
          </div>
        </section>
      )}

      <div className="mt-8 flex flex-wrap items-center gap-4">
        <StartButton />
        <Link
          href="/"
          className="font-semibold text-terra-dark underline underline-offset-2"
        >
          Back to Home
        </Link>
      </div>
    </div>
  );
}

export function PreventionPage({ page }: { page: Prevention }) {
  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
      <h1 className="font-display text-4xl font-bold tracking-tight text-terra-dark">
        {page.heading}
      </h1>
      {page.sections.map((section, i) => (
        <section key={i} className="mt-8">
          {section.heading && (
            <h2 className="font-display text-2xl font-bold text-terra-dark">
              {section.heading}
            </h2>
          )}
          {section.paragraphs?.map((p, j) => (
            <p key={j} className="mt-3 leading-relaxed text-ink/90">
              {p}
            </p>
          ))}
          {section.items && (
            <ul className="mt-3 list-disc space-y-2 pl-5 leading-relaxed">
              {section.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          )}
        </section>
      ))}
      <div className="mt-10 flex flex-wrap items-center gap-4">
        <StartButton />
        <Link
          href="/"
          className="font-semibold text-terra-dark underline underline-offset-2"
        >
          Back to Home
        </Link>
      </div>
    </div>
  );
}
