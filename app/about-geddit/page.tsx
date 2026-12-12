import type { Metadata } from "next";
import { StartButton } from "@/components/Pages";

export const metadata: Metadata = {
  title: "Practical Problem Solving Help | About Geddit Canada",
  description:
    "Geddit provides practical problem solving help, making it easier to organize everyday challenges, understand your options, and decide what to do next.",
  alternates: { canonical: "/about-geddit" },
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
      <h1 className="font-display text-4xl font-bold tracking-tight text-terra-dark">
        About Geddit
      </h1>
      <div className="mt-6 space-y-4 leading-relaxed text-ink/90">
        <p>
          Geddit provides practical problem solving help, making it easier to
          organize everyday challenges, understand your options, and decide
          what to do next.
        </p>
        <p>
          Our CAD $15 one-time Quick Plan provides practical next steps, an
          editable message and a downloadable checklist.
        </p>
        <p>
          The questionnaire is free to complete; purchasing a personalized plan
          is optional.
        </p>
        <p>
          Geddit provides general information and organizational tools, not
          legal, financial or other professional advice. You remain in control
          of your decisions.
        </p>
      </div>
      <div className="mt-8">
        <StartButton />
      </div>
      <p className="mt-8 text-sm text-muted">
        Contact Geddit:{" "}
        <a
          href="mailto:gedditsolutions@gmail.com"
          className="font-semibold text-terra-dark underline underline-offset-2"
        >
          gedditsolutions@gmail.com
        </a>
      </p>
    </div>
  );
}
