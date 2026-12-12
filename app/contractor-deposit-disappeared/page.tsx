import type { Metadata } from "next";
import Link from "next/link";
import { StartButton } from "@/components/Pages";
import { VideoPlayer } from "@/components/VideoPlayer";

export const metadata: Metadata = {
  title: "Contractor Took My Deposit and Disappeared in BC | Geddit",
  description:
    "Paid a deposit and the contractor vanished in BC? The steps in order: freeze the record, one written demand, card dispute, Consumer Protection BC, and where a money claim goes.",
  alternates: { canonical: "/contractor-deposit-disappeared" },
};

// Facts checked Dec 10, 2026 against BC Laws, gov.bc.ca and Consumer
// Protection BC. Card-dispute deadlines vary by issuer, so no day count
// is stated.
export default function Page() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
      <p className="text-xs font-bold uppercase tracking-widest text-terra">
        Home &amp; Property · BC
      </p>
      <h1 className="mt-2 font-display text-4xl font-bold tracking-tight text-terra-dark">
        Contractor took your deposit and disappeared?
      </h1>
      <p className="mt-4 text-lg font-semibold">
        You paid, no work started, and now nobody answers.
      </p>
      <p className="mt-4 leading-relaxed text-ink/90">
        The quick answer: do not send more money. Freeze the record, send
        one written demand with a refund deadline, check whether a card
        dispute applies, report it to Consumer Protection BC, and know
        where a money claim goes if the deposit still does not come back.
        The order matters, and this page walks through it.
      </p>
      <p className="mt-4 leading-relaxed text-ink/90">
        This is a different problem from a contractor walking off halfway
        through a job. There is no half-finished work to protect and no
        holdback to argue over yet. The job now is getting the money back,
        and doing it in an order that keeps your options open.
      </p>

      <div className="mt-8 rounded-2xl border border-line bg-card p-5 sm:p-6">
        <h2 className="font-display text-2xl font-bold tracking-tight text-terra-dark">
          Watch: Your contractor took the deposit and disappeared
        </h2>
        <div className="mx-auto mt-5 w-full max-w-[300px]">
          <VideoPlayer
            src="/videos/contractor-deposit-disappeared.mp4"
            poster="/videos/contractor-deposit-disappeared-poster.jpg"
            label="Video: Contractor took your deposit and disappeared in BC"
          />
        </div>
        <p className="mt-5 max-w-2xl text-[15px] leading-relaxed text-muted">
          Do not send more money. Freeze the record, send one written demand
          with a refund deadline, and know where a money claim goes in BC.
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
          1. Stop paying and freeze the record
        </h2>
        <p className="mt-3 leading-relaxed text-ink/90">
          Do not send more money to &ldquo;get them started.&rdquo; Gather
          everything into one place: the signed contract or written quote,
          every message about the job, proof of each payment, and photos of
          the site as it stands. Note the dates you paid, the dates work was
          supposed to start, and every time you tried to reach them since.
        </p>
      </section>

      <section className="mt-8">
        <h2 className="font-display text-2xl font-bold text-terra-dark">
          2. Send one written demand
        </h2>
        <p className="mt-3 leading-relaxed text-ink/90">
          One clear message, in writing, to the contractor: what was agreed,
          what you paid, that no work has been done, and a date for a full
          refund or a confirmed start date. Seven to fourteen days is a fair
          window. Keep proof you sent it. This letter matters later, whatever
          route you take next, because it shows you gave them a chance to fix
          it.
        </p>
      </section>

      <section className="mt-8">
        <h2 className="font-display text-2xl font-bold text-terra-dark">
          3. If you paid by credit card, call the card issuer now
        </h2>
        <p className="mt-3 leading-relaxed text-ink/90">
          A payment for services that were never delivered is a standard
          reason for a card dispute, but issuers set their own deadlines, so
          ask quickly rather than waiting to see if the contractor reappears.
          If you paid by e-transfer or cheque, ask your bank what recovery is
          possible. Do not assume the money can be pulled back.
        </p>
      </section>

      <section className="mt-8">
        <h2 className="font-display text-2xl font-bold text-terra-dark">
          4. Work out whether this is a dispute or a fraud
        </h2>
        <p className="mt-3 leading-relaxed text-ink/90">
          Most cases are contract disputes: a real business that took the
          money and stopped answering. But if the business looks fake, the
          name or licence they gave you does not check out, or the money was
          taken with no intention of doing the work, report it to your local
          police non-emergency line and to the Canadian Anti-Fraud Centre.
          A fraud report does not get your money back by itself, but it
          creates a record and it is the right route when deception, not just
          bad service, is the story.
        </p>
      </section>

      <section className="mt-8">
        <h2 className="font-display text-2xl font-bold text-terra-dark">
          5. Complain to Consumer Protection BC
        </h2>
        <p className="mt-3 leading-relaxed text-ink/90">
          Consumer Protection BC is the provincial regulator for deceptive
          business practices under BC&apos;s Business Practices and Consumer
          Protection Act. Ask the business to fix the problem first, then use
          its online complaint assistant. Two honest limits: it investigates
          practices, it does not order your money back, and poor service on
          its own is usually outside its scope. The money claim itself goes
          to the tribunal or court below.
        </p>
      </section>

      <section className="mt-8">
        <h2 className="font-display text-2xl font-bold text-terra-dark">
          6. Where a money claim goes in BC
        </h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 leading-relaxed">
          <li>
            <strong>$5,000 or less:</strong> the Civil Resolution Tribunal
            (CRT) resolves most small claims, largely online and without
            needing a lawyer.
          </li>
          <li>
            <strong>$5,001 to $35,000:</strong> Provincial Court, Small
            Claims division.
          </li>
          <li>
            <strong>Over $35,000:</strong> BC Supreme Court.
          </li>
        </ul>
        <p className="mt-3 leading-relaxed text-ink/90">
          In BC most civil claims must be started within two years of
          discovery, so do not let the file sit while you wait for a reply
          that is not coming. If any work was actually done before the
          contractor vanished, read the{" "}
          <Link
            href="/post/contractor-walked-off-the-job-bc"
            className="font-semibold text-terra-dark underline underline-offset-2"
          >
            contractor walk-off guide
          </Link>{" "}
          as well: the 10% holdback and the 45-day lien clock may apply to
          that work. And before you hire anyone to replace them, the{" "}
          <Link
            href="/hiring-a-contractor"
            className="font-semibold text-terra-dark underline underline-offset-2"
          >
            hiring a contractor checklist
          </Link>{" "}
          is the set of checks to run first.
        </p>
      </section>

      <section className="mt-8">
        <h2 className="font-display text-2xl font-bold text-terra-dark">
          What your written demand should say
        </h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 leading-relaxed">
          <li>The date of the agreement, the job, and the total price</li>
          <li>How much you paid, when, and how</li>
          <li>That no work has started and your messages have gone unanswered</li>
          <li>A clear ask: a full refund by a named date, or a confirmed start date in writing</li>
          <li>That you will keep the record and consider a card dispute, a complaint and a money claim if it is not resolved</li>
        </ul>
        <p className="mt-3 leading-relaxed text-ink/90">
          Keep it calm and factual. A contractor who is behind schedule,
          ill or in a genuine dispute about the scope should be able to
          answer it, and a fair letter helps you either way.
        </p>
      </section>

      <section className="mt-8">
        <h2 className="font-display text-2xl font-bold text-terra-dark">
          What not to do
        </h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 leading-relaxed">
          <li>Do not pay more to &ldquo;unlock&rdquo; the job or cover materials you cannot see.</li>
          <li>Do not delete messages, even the awkward ones.</li>
          <li>Do not wait out a card-dispute deadline hoping they reappear.</li>
          <li>Do not post accusations you cannot prove. Stick to dates, amounts and documents.</li>
        </ul>
      </section>

      <section className="mt-8 rounded-2xl border border-line bg-card p-6">
        <h2 className="font-display text-xl font-bold text-terra-dark">
          What to gather before you act
        </h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 leading-relaxed">
          <li>Contract, quote or written agreement, and any change orders</li>
          <li>Proof of payment: card statement, e-transfer record or cheque image</li>
          <li>The full message history, with dates</li>
          <li>Photos of the site showing no work done</li>
          <li>The business name, phone, email, address and licence details they gave you</li>
          <li>Your written demand and proof you sent it</li>
        </ul>
      </section>

      <p className="mt-8 text-sm leading-relaxed text-ink/70">
        General information, not legal advice. This page is general
        information about British Columbia rules. It is not legal, tax,
        financial or other professional advice, and it does not cover every
        exception. If a deadline is running or a large amount is at stake,
        get advice promptly from a qualified professional or the official
        body named above. Sources checked December 10, 2026.
      </p>

      <section className="mt-8">
        <h2 className="font-display text-2xl font-bold text-terra-dark">Official sources</h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 leading-relaxed">
          <li><a className="font-semibold text-terra-dark underline underline-offset-2" href="https://www2.gov.bc.ca/gov/content/justice/about-bcs-justice-system/legislation-policy/resources/civil-resolution-tribunal-act">BC government: Civil Resolution Tribunal Act and small claims up to $5,000</a></li>
          <li><a className="font-semibold text-terra-dark underline underline-offset-2" href="http://www2.gov.bc.ca/gov/content/justice/courthouse-services/small-claims/how-to-guides">BC government: small claims how-to guides</a></li>
          <li><a className="font-semibold text-terra-dark underline underline-offset-2" href="https://provincialcourt.bc.ca/navigating-court-case/small-claims/claims-5000">Provincial Court of BC: claims up to $5,000</a></li>
          <li><a className="font-semibold text-terra-dark underline underline-offset-2" href="https://consumerprotectionbc.ca/complaint-assistant">Consumer Protection BC: complaint assistant</a></li>
          <li><a className="font-semibold text-terra-dark underline underline-offset-2" href="https://www.bclaws.gov.bc.ca/civix/document/id/complete/statreg/97045_01">BC Laws: Builders Lien Act</a></li>
        </ul>
      </section>

      <p className="mt-8 leading-relaxed text-ink/90">
        Want the steps in your own dates and amounts? Start Geddit&apos;s
        free questionnaire. If you want it organized for you, the optional
        $15 one-time Quick Plan turns your facts into a personalized action
        plan with an editable message and a checklist. It does not guarantee
        a refund.
      </p>

      <div className="mt-8 flex flex-wrap items-center gap-4">
        <StartButton />
        <Link
          href="/home-property"
          className="font-semibold text-terra-dark underline underline-offset-2"
        >
          Back to Home &amp; Property
        </Link>
      </div>
    </div>
  );
}
