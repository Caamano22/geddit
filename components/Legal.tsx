export type LegalSection = { heading: string; paragraphs: string[] };

export function LegalPage({
  heading,
  updated,
  intro,
  sections,
}: {
  heading: string;
  updated: string;
  intro: string[];
  sections: LegalSection[];
}) {
  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
      <h1 className="font-display text-4xl font-bold tracking-tight text-terra-dark">
        {heading}
      </h1>
      <p className="mt-3 text-sm text-muted">Last updated: {updated}</p>
      <div className="mt-6 space-y-4 leading-relaxed text-ink/90">
        {intro.map((p, i) => (
          <p key={i}>{p}</p>
        ))}
      </div>
      {sections.map((s) => (
        <section key={s.heading} className="mt-8">
          <h2 className="font-display text-xl font-bold text-terra-dark">
            {s.heading}
          </h2>
          {s.paragraphs.map((p, i) => (
            <p key={i} className="mt-3 leading-relaxed text-ink/90">
              {p}
            </p>
          ))}
        </section>
      ))}
    </div>
  );
}
