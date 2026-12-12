import type { Metadata } from "next";
import Link from "next/link";
import { StartButton } from "@/components/Pages";
import { VideoPlayer } from "@/components/VideoPlayer";

export const metadata: Metadata = {
  title: "ICBC Says I'm at Fault? How to Dispute It in BC | Geddit",
  description:
    "Disagree with ICBC's fault assessment in BC? The two 90-day clocks, the CL281 and CL722 letters, what evidence to gather, and how a Civil Resolution Tribunal claim works.",
  alternates: { canonical: "/icbc-says-im-at-fault" },
};

// Facts checked December 11, 2026 against official sources only:
// ICBC, responsibility assessment disputes (claims representative, then
// manager, then Responsibility Review Team and the CL722, then the CRT).
// Insurance (Vehicle) Regulation s. 148.8 (written request for a detailed
// assessment must be received by ICBC within 90 days after the date of the
// CL 281 notification). Accident Claims Regulation ss. 9 and 10 (CRT request
// no more than 90 days after the date of the CL 722; the person filing must
// prove both that ICBC acted improperly or unreasonably and that their
// responsibility is less than ICBC assigned). Civil Resolution Tribunal,
// vehicle accidents page and September 1, 2022 release (jurisdiction over
// ICBC responsibility assessments, both deadlines set by law and not
// extendable by the CRT). ICBC's page says 90 days after receiving the
// CL722, but the regulation and the CRT count from the date of the CL722,
// so this page uses the letter date. No filing fee and no premium
// consequence is stated, because neither was verified for this page.
export default function Page() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
      <p className="text-xs font-bold uppercase tracking-widest text-terra">
        Auto · BC
      </p>
      <h1 className="mt-2 font-display text-4xl font-bold tracking-tight text-terra-dark">
        ICBC says I&apos;m at fault, but I&apos;m not
      </h1>
      <p className="mt-4 text-lg font-semibold">
        You do not just have an opinion to argue. You have two clocks.
      </p>
      <p className="mt-4 leading-relaxed text-ink/90">
        The quick answer: talk to your ICBC claims representative first, then
        their manager if that does not resolve it. But do not let phone calls
        eat the deadline. To keep the independent tribunal route open, ICBC
        must receive your written request for a detailed responsibility
        assessment within 90 days after the date of its first responsibility
        letter, the CL281. That detailed assessment is called the CL722. If
        you still disagree, a claim to the Civil Resolution Tribunal (CRT)
        must be made no more than 90 days after the date of the CL722. Count
        from the dates printed on the letters, not the day they reached your
        mailbox.
      </p>
      <p className="mt-4 leading-relaxed text-ink/90">
        That last point matters. ICBC&apos;s own dispute page describes the
        second clock as 90 days after receiving the CL722. The regulation
        that sets the limit, and the CRT itself, count 90 days from the date
        of the CL722 letter. Use the letter date. It is the earlier and
        safer count, and the CRT says both deadlines are set by law and it
        cannot extend them or make exceptions.
      </p>

      <div className="mt-8 rounded-2xl border border-line bg-card p-5 sm:p-6">
        <h2 className="font-display text-2xl font-bold tracking-tight text-terra-dark">
          Watch: ICBC says you share the blame
        </h2>
        <div className="mx-auto mt-5 w-full max-w-[300px]">
          <VideoPlayer
            src="/videos/icbc-says-im-at-fault.mp4"
            poster="/videos/icbc-says-im-at-fault-poster.jpg"
            label="Video: ICBC says I'm at fault, but I'm not"
          />
        </div>
        <p className="mt-5 max-w-2xl text-[15px] leading-relaxed text-muted">
          Gather the evidence, then mind both 90-day clocks — counted from
          the dates printed on the CL281 and CL722 letters, not the day they
          arrived.
        </p>
        <p className="mt-2 text-sm">
          <Link
            href="/videos"
            className="font-semibold text-terra-dark underline underline-offset-2"
          >
            See all videos →
          </Link>
        </p>
      </div>

      <section className="mt-8">
        <h2 className="font-display text-2xl font-bold text-terra-dark">
          1. Read the letter and write down its date
        </h2>
        <p className="mt-3 leading-relaxed text-ink/90">
          The first letter, the notification of responsibility (CL281), tells
          you whether ICBC found you responsible for the crash, and to what
          degree. Note the date on the letter, the share of responsibility
          assigned to you, and the claim number. Put the date 90 days after
          the letter date in your calendar the same day, with a reminder well
          before it. If you are not sure which letter you have, ask ICBC to
          confirm in writing.
        </p>
      </section>

      <section className="mt-8">
        <h2 className="font-display text-2xl font-bold text-terra-dark">
          2. Talk to the claims representative, then the manager
        </h2>
        <p className="mt-3 leading-relaxed text-ink/90">
          ICBC&apos;s process starts with your claims representative. This is
          your chance to point out anything that may have been overlooked and
          to ask how the assessment was made. Ask what evidence ICBC relied
          on, whether it had your photos, video and witness details, and
          which rule of the road it applied. If your concerns are not
          resolved, you can ask to speak with their manager. ICBC says that
          if you still disagree after speaking with the manager, the manager
          will have your case referred to its Responsibility Review Team,
          which issues the detailed responsibility assessment, the CL722.
        </p>
        <p className="mt-3 leading-relaxed text-ink/90">
          Keep notes of every call, with dates and what was said. A fair
          reading cuts both ways here. ICBC may have evidence you have not
          seen, and the other driver may honestly remember the crash
          differently. Your job is to find out what the decision rests on and
          whether something important was missed.
        </p>
      </section>

      <section className="mt-8">
        <h2 className="font-display text-2xl font-bold text-terra-dark">
          3. Protect the first 90 days in writing
        </h2>
        <p className="mt-3 leading-relaxed text-ink/90">
          Under section 148.8 of BC&apos;s Insurance (Vehicle) Regulation, you
          cannot start a CRT responsibility claim unless ICBC issued the
          CL281, you made a written request for a detailed responsibility
          assessment in the form and manner ICBC requires, and you received
          the CL722. That written request must be received by ICBC within 90
          days after the date of the CL281.
        </p>
        <p className="mt-3 leading-relaxed text-ink/90">
          So do not assume a phone call, however helpful, counts as the
          written request. Ask ICBC how it wants the written request sent,
          send it that way well before day 90, and keep proof of what you sent
          and when ICBC received it. The regulation says ICBC must then issue
          the CL722 as soon as practicable.
        </p>
      </section>

      <section className="mt-8 rounded-2xl border border-line bg-card p-6">
        <h2 className="font-display text-xl font-bold text-terra-dark">
          An outline for the written review request
        </h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 leading-relaxed">
          <li>
            Your name, the claim number, the crash date and place, and the
            date of the CL281 you are responding to
          </li>
          <li>
            One clear sentence saying you are requesting a detailed
            responsibility assessment and that you disagree with the share of
            responsibility assigned to you
          </li>
          <li>
            What happened, in order, in plain facts rather than conclusions
          </li>
          <li>
            The specific points you say were overlooked or got wrong, each
            tied to a piece of evidence you are attaching
          </li>
          <li>
            The rule of the road you say applies, and why the facts fit it
          </li>
          <li>
            A list of everything attached, and a request that ICBC confirm it
            received your request and on what date
          </li>
        </ul>
        <p className="mt-3 leading-relaxed text-ink/90">
          Short and specific beats long and angry. &ldquo;The dashcam file
          shows my signal on before the lane change&rdquo; gives a reviewer
          something to check. &ldquo;This is unfair&rdquo; does not.
        </p>
      </section>

      <section className="mt-8">
        <h2 className="font-display text-2xl font-bold text-terra-dark">
          4. When the CL722 arrives, start the second clock
        </h2>
        <p className="mt-3 leading-relaxed text-ink/90">
          Read the detailed assessment against your evidence. Does it address
          the video, the witness, or the point you raised? Does it explain
          how the rule of the road applies to the facts as ICBC understands
          them? Note the date of the CL722 and calendar 90 days after that
          date. Under section 9 of the Accident Claims Regulation, a request
          asking the CRT to resolve the responsibility claim cannot be made
          more than 90 days after the date of the CL722.
        </p>
      </section>

      <section className="mt-8">
        <h2 className="font-display text-2xl font-bold text-terra-dark">
          5. Decide honestly whether a CRT claim fits
        </h2>
        <p className="mt-3 leading-relaxed text-ink/90">
          The CRT is independent of ICBC, and its vehicle accident
          jurisdiction includes ICBC&apos;s assessment of responsibility for
          an accident. ICBC notes the CRT can help resolve disputes without
          the need for legal representation, and the CRT&apos;s free Solution
          Explorer explains your options and gives you the right application
          form for your issue.
        </p>
        <p className="mt-3 leading-relaxed text-ink/90">
          Be clear about the test, though. Under section 10 of the Accident
          Claims Regulation, the person who starts the claim has to prove
          both things: that ICBC acted improperly or unreasonably in
          assigning responsibility, and that their own responsibility is less
          than the share ICBC assigned. Disagreeing with the result is not, on
          its own, the same as showing ICBC acted unreasonably. Evidence ICBC
          never considered, or a detailed assessment that does not deal with
          the evidence in front of it, is the kind of thing to look for.
        </p>
        <p className="mt-3 leading-relaxed text-ink/90">
          Set your expectations on timing too. When this page was checked,
          the CRT&apos;s vehicle accidents page warned that high claim volumes
          can mean several months before an application is reviewed and a
          Dispute Notice is issued. Filing in time protects your claim. It
          does not promise a fast answer.
        </p>
      </section>

      <section className="mt-8 rounded-2xl border border-line bg-card p-6">
        <h2 className="font-display text-xl font-bold text-terra-dark">
          Evidence to gather before you argue
        </h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 leading-relaxed">
          <li>
            The CL281 and, when it comes, the CL722, with the date of each
            letter noted
          </li>
          <li>
            Your written request for the detailed assessment and proof of when
            ICBC received it
          </li>
          <li>
            Dashcam or other video, kept as the original file, unedited, with
            a backup copy
          </li>
          <li>
            Witness names and contact details, and what each witness actually
            saw, in their own words
          </li>
          <li>
            Photos of the vehicles, the damage, the road, the signs and
            signals, and the conditions
          </li>
          <li>
            A simple diagram showing lanes, directions, positions and the
            point of impact
          </li>
          <li>
            The rule of the road you say applies, and the facts that connect
            it to this crash
          </li>
          <li>
            Your notes of every call with ICBC, with dates
          </li>
        </ul>
      </section>

      <section className="mt-8">
        <h2 className="font-display text-2xl font-bold text-terra-dark">
          What not to do
        </h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 leading-relaxed">
          <li>
            Do not wait for a call back while a 90-day clock runs. The
            deadlines are set by law, and the CRT says it cannot extend them.
          </li>
          <li>
            Do not count either clock from the day a letter arrived. Count
            from the date of the letter.
          </li>
          <li>
            Do not treat a phone disagreement as the written request the
            regulation requires, or as a CRT filing.
          </li>
          <li>
            Do not edit, trim or rename your only copy of video evidence, and
            do not coach a witness. Originals and honest accounts are worth
            more than polished ones.
          </li>
          <li>
            Do not build the whole case on &ldquo;the other driver is
            lying.&rdquo; Point to the fact, the evidence for it, and the rule
            that follows.
          </li>
          <li>
            Do not guess at what fault will do to your premiums or repairs.
            This page does not calculate either. Ask ICBC or your broker about
            your own policy.
          </li>
        </ul>
      </section>

      <section className="mt-8">
        <h2 className="font-display text-2xl font-bold text-terra-dark">
          If you were hurt
        </h2>
        <p className="mt-3 leading-relaxed text-ink/90">
          Injury and accident benefits are a separate question from the fault
          assessment on this page, and this page does not assess them. The
          CRT&apos;s vehicle accident jurisdiction also includes entitlement
          to accident benefits, and its Solution Explorer is the place to see
          which route fits. If benefits, treatment or income are in dispute,
          get advice about your own situation rather than relying on a general
          page.
        </p>
      </section>

      <section className="mt-8">
        <h2 className="font-display text-2xl font-bold text-terra-dark">
          Official sources
        </h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 leading-relaxed">
          <li>
            <a
              href="https://www.icbc.com/claims/disputes-appeals/responsibility-assessment-disputes"
              className="font-semibold text-terra-dark underline underline-offset-2"
            >
              ICBC: responsibility assessment disputes
            </a>
          </li>
          <li>
            <a
              href="https://civilresolutionbc.ca/solution-explorer/vehicle-accidents/"
              className="font-semibold text-terra-dark underline underline-offset-2"
            >
              Civil Resolution Tribunal: vehicle accidents and the Solution
              Explorer
            </a>
          </li>
          <li>
            <a
              href="https://www.bclaws.gov.bc.ca/civix/document/id/complete/statreg/447_83_10a"
              className="font-semibold text-terra-dark underline underline-offset-2"
            >
              Insurance (Vehicle) Regulation, section 148.8 (BC Laws)
            </a>
          </li>
          <li>
            <a
              href="https://www.bclaws.gov.bc.ca/civix/document/id/complete/statreg/233_2018"
              className="font-semibold text-terra-dark underline underline-offset-2"
            >
              Accident Claims Regulation, sections 9 and 10 (BC Laws)
            </a>
          </li>
        </ul>
        <p className="mt-3 leading-relaxed text-ink/90">
          More auto problems are gathered on the{" "}
          <Link
            href="/auto"
            className="font-semibold text-terra-dark underline underline-offset-2"
          >
            Auto page
          </Link>
          . If the crash means replacing the vehicle, the{" "}
          <Link
            href="/buying-a-used-vehicle"
            className="font-semibold text-terra-dark underline underline-offset-2"
          >
            buying a used vehicle checklist
          </Link>{" "}
          is worth running before you pay anyone.
        </p>
      </section>

      <section className="mt-8 rounded-2xl border border-line bg-card p-6">
        <h2 className="font-display text-xl font-bold text-terra-dark">
          Want the steps laid out for your letters and dates?
        </h2>
        <p className="mt-3 leading-relaxed text-ink/90">
          Start with the free questionnaire at app.geddit.ca. If you want
          more, the optional Quick Plan is a one-time $15 plan that
          personalizes the timeline, the evidence to gather, and your next
          message around the letters you actually have. It is an organizing
          and planning tool. It cannot promise to overturn ICBC&apos;s fault
          assessment, and no honest service can.
        </p>
      </section>

      <p className="mt-8 text-sm leading-relaxed text-ink/70">
        General information, not legal advice. This page is general
        information about British Columbia rules. It is not legal, tax,
        financial or other professional advice, and it does not cover every
        exception. Deadlines depend on the dates and documents in your own
        claim, so check the official sources above and, if a deadline is
        running or a large amount is at stake, get advice promptly from a
        qualified professional or the official body named above. Sources
        checked December 11, 2026: ICBC, responsibility assessment disputes;
        Civil Resolution Tribunal, vehicle accidents; Insurance (Vehicle)
        Regulation section 148.8 and Accident Claims Regulation sections 9
        and 10, on BC Laws.
      </p>

      <div className="mt-8 flex flex-wrap items-center gap-4">
        <StartButton />
        <Link
          href="/auto"
          className="font-semibold text-terra-dark underline underline-offset-2"
        >
          Back to Auto
        </Link>
      </div>
    </div>
  );
}
