import type { Metadata } from "next";
import Link from "next/link";
import { StartButton } from "@/components/Pages";
import { VideoPlayer } from "@/components/VideoPlayer";

export const metadata: Metadata = {
  title: "Final Pay in BC: 48 Hours If Fired, 6 Days If You Quit | Geddit",
  description:
    "BC final pay deadlines: 48 hours when the employer ends the employment, 6 days when you quit. What counts as final wages, deductions, and the Employment Standards complaint.",
  alternates: { canonical: "/final-paycheque-not-arrived-bc" },
};

// Facts checked December 11, 2026 against official sources only:
// BC Employment Standards Act ss. 18, 21, 63, 68, 74 (BC Laws, current to
// Nov 24, 2026), Employment Standards Branch guidance and Interpretation
// Guidelines, and Canada.ca for the federal Record of Employment. No
// common-law severance assessment. No fee stated except the verified
// no-fee complaint.
export default function Page() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
      <p className="text-xs font-bold uppercase tracking-widest text-terra">Work · BC</p>
      <h1 className="mt-2 font-display text-4xl font-bold tracking-tight text-terra-dark">
        I was fired and my final paycheque hasn&apos;t arrived
      </h1>
      <p className="mt-4 text-lg font-semibold">In BC, final pay is not &ldquo;next payday&rdquo; by default.</p>
      <p className="mt-4 leading-relaxed text-ink/90">
        The quick answer: under section 18 of BC&apos;s Employment Standards
        Act, when the employer terminates the employment, all wages owing must
        be paid within 48 hours after the employer terminates it. When the
        employee quits, the deadline is within 6 days. Final wages can include
        regular wages, overtime, statutory holiday pay, unpaid vacation pay,
        and compensation for length of service where it is owed. If the money
        is late or short, ask in writing first, with your dates and numbers,
        then use the Employment Standards Branch complaint process if needed.
      </p>

      <div className="mt-8 rounded-2xl border border-line bg-card p-5 sm:p-6">
        <h2 className="font-display text-2xl font-bold tracking-tight text-terra-dark">
          Watch: Your final pay still hasn&apos;t arrived
        </h2>
        <div className="mx-auto mt-5 w-full max-w-[300px]">
          <VideoPlayer
            src="/videos/final-paycheque-not-arrived-bc.mp4"
            poster="/videos/final-paycheque-not-arrived-bc-poster.jpg"
            label="Video: Fired in BC and your final pay still hasn't arrived"
          />
        </div>
        <p className="mt-5 max-w-2xl text-[15px] leading-relaxed text-muted">
          Next payday is not the rule. If your employer ended the job, wages
          owing are due within 48 hours. If you quit, within 6 days.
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
        <h2 className="font-display text-2xl font-bold text-terra-dark">1. Pin down who ended it, and when</h2>
        <p className="mt-3 leading-relaxed text-ink/90">
          Write down the termination date, your last day worked, and who ended
          the employment. Those facts choose the clock. The Branch guide says
          the 6 days after quitting are calendar days after the last working
          day or the date you quit, whichever is later. A temporary layoff is
          not automatically a termination, and separate rules apply, so do not
          assume every layoff triggers the 48-hour rule.
        </p>
      </section>

      <section className="mt-8">
        <h2 className="font-display text-2xl font-bold text-terra-dark">2. Work out what should be in the final payment</h2>
        <p className="mt-3 leading-relaxed text-ink/90">
          List hours and wages to the last day, overtime, statutory holiday
          pay, unpaid vacation pay, time-bank money, and commissions that are
          actually due under your contract. Commissions not yet due under the
          contract are not automatically in the 48-hour payment.
        </p>
        <p className="mt-3 leading-relaxed text-ink/90">
          Compensation for length of service is the statutory minimum only.
          Under section 63, an employer may give written working notice, pay
          compensation, or combine them: nothing at 3 consecutive months or
          less, 1 week after 3 months, 2 weeks after 12 months, and 3 weeks
          after 3 years plus a week for each additional year, to a maximum of
          8 weeks. It is not owed in every firing. Quitting, retirement, just
          cause, and other limited exceptions matter, and the employer must
          prove just cause if it relies on it. This page does not assess
          common-law reasonable notice or contractual severance.
        </p>
      </section>

      <section className="mt-8">
        <h2 className="font-display text-2xl font-bold text-terra-dark">3. Check the deductions</h2>
        <p className="mt-3 leading-relaxed text-ink/90">
          Tax, EI, CPP and a court garnishment can lawfully reduce the net
          cheque, and some other deductions need your written approval. But
          section 21 generally bars withholding wages except as the Act or
          another law permits, and BC guidance says employees cannot be made
          to pay the employer&apos;s business expenses even if they agreed:
          stolen or damaged property, cash shortages, poor-quality work, or a
          customer not paying are the usual examples. Ask the employer to
          explain its calculation and each deduction.
        </p>
      </section>

      <section className="mt-8 rounded-2xl border border-line bg-card p-6">
        <h2 className="font-display text-xl font-bold text-terra-dark">An outline for the written ask</h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 leading-relaxed">
          <li>Your name, job, start date, termination date and last day worked</li>
          <li>That the employer ended the employment, if that is what happened, and the 48-hour deadline in section 18</li>
          <li>Each amount you say is owing, with hours, rate and dates</li>
          <li>Any deduction you are questioning, named exactly</li>
          <li>A request for payment and a written breakdown by a specific date</li>
          <li>How to reach you, and a copy kept for yourself</li>
        </ul>
        <p className="mt-3 leading-relaxed text-ink/90">
          A late payment is not automatically deliberate. Clear numbers give
          payroll something to fix, and give the Branch a record if it is not fixed.
        </p>
      </section>

      <section className="mt-8">
        <h2 className="font-display text-2xl font-bold text-terra-dark">4. If it is not resolved, complain in time</h2>
        <p className="mt-3 leading-relaxed text-ink/90">
          There is no fee to submit an Employment Standards complaint, and no
          former self-help kit is required first, though BC still suggests
          trying to resolve it informally. A former employee must generally
          file within 6 months after the last day of employment under section
          74(3). An extension is possible only in special circumstances, so
          do not rely on one. The Branch may gather information from both
          sides, arrange a resolution meeting, investigate, and issue a
          written determination. It says the process can take several months.
        </p>
        <p className="mt-3 leading-relaxed text-ink/90">
          Unionized and federally regulated workplaces, excluded jobs, safety,
          discrimination and harassment are outside this complaint process.
          Union members should contact their union. The Branch cannot give
          legal advice or decide a common-law wrongful-dismissal claim.
        </p>
      </section>

      <section className="mt-8">
        <h2 className="font-display text-2xl font-bold text-terra-dark">5. The Record of Employment runs on a different clock</h2>
        <p className="mt-3 leading-relaxed text-ink/90">
          The Record of Employment is federal, for Employment Insurance, not a
          BC final-pay document. Canada.ca says an electronically issued record
          generally must be issued within five calendar days after the end of
          the pay period in which the interruption of earnings occurs. Do not
          assume it is due inside BC&apos;s 48 hours.
        </p>
      </section>

      <section className="mt-8 rounded-2xl border border-line bg-card p-6">
        <h2 className="font-display text-xl font-bold text-terra-dark">Evidence to gather</h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 leading-relaxed">
          <li>Employment contract, offer letter and pay rate</li>
          <li>Termination letter, notice, and last schedule or time records</li>
          <li>Recent pay stubs, vacation and overtime records</li>
          <li>Your calculation of each amount owing</li>
          <li>The final pay stub and bank record, if anything arrived</li>
          <li>Your written ask and every reply</li>
        </ul>
      </section>

      <section className="mt-8">
        <h2 className="font-display text-2xl font-bold text-terra-dark">What not to do</h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 leading-relaxed">
          <li>Do not accept &ldquo;next payday&rdquo; without checking section 18 against your termination date.</li>
          <li>Do not let the general 6-month complaint deadline drift while waiting for a call back.</li>
          <li>Do not claim a severance figure from an online calculator as if it were the BC statutory minimum.</li>
          <li>Do not sign a release you do not understand to get wages already owing. Get advice first.</li>
        </ul>
      </section>

      <section className="mt-8">
        <h2 className="font-display text-2xl font-bold text-terra-dark">Official sources</h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 leading-relaxed">
          <li><a href="https://www2.gov.bc.ca/gov/content/employment-business/employment-standards-advice/employment-standards/termination/quit-fired" className="font-semibold text-terra-dark underline underline-offset-2">BC Employment Standards: quit or fired, final wages</a></li>
          <li><a href="https://www.bclaws.gov.bc.ca/civix/document/id/lc/statreg/96113_01" className="font-semibold text-terra-dark underline underline-offset-2">Employment Standards Act (BC Laws)</a></li>
          <li><a href="https://www2.gov.bc.ca/gov/content/employment-business/employment-standards-advice/employment-standards/complaint-process?bcgovtm=homepage" className="font-semibold text-terra-dark underline underline-offset-2">BC Employment Standards complaint process</a></li>
          <li><a href="https://www.canada.ca/en/revenue-agency/services/tax/businesses/topics/payroll/payroll-deductions-contributions/employment-insurance-ei/record-employment.html" className="font-semibold text-terra-dark underline underline-offset-2">Canada.ca: Record of Employment</a></li>
        </ul>
        <p className="mt-3 leading-relaxed text-ink/90">
          More work problems are on the <Link href="/work" className="font-semibold text-terra-dark underline underline-offset-2">Work page</Link>, and the blog covers <Link href="/post/owed-wages-overtime-bc-employment-standards" className="font-semibold text-terra-dark underline underline-offset-2">owed wages and overtime</Link>.
        </p>
      </section>

      <section className="mt-8 rounded-2xl border border-line bg-card p-6">
        <h2 className="font-display text-xl font-bold text-terra-dark">Want your dates and amounts laid out?</h2>
        <p className="mt-3 leading-relaxed text-ink/90">
          Start with the free questionnaire at app.geddit.ca. If you want more,
          the optional Quick Plan is a one-time $15 plan that personalizes the
          timeline, pay checklist and next message. It is an organizing tool,
          not legal advice, and it cannot promise what the Branch will decide.
        </p>
      </section>

      <p className="mt-8 text-sm leading-relaxed text-ink/70">
        General information, not legal advice. This page is general information
        about British Columbia rules and does not cover every exception,
        contract, collective agreement or federally regulated job. Check the
        official sources above and get advice promptly if a deadline is running
        or a large amount is at stake. Sources checked December 11, 2026.
      </p>
      <div className="mt-8 flex flex-wrap items-center gap-4">
        <StartButton />
        <Link href="/work" className="font-semibold text-terra-dark underline underline-offset-2">Back to Work</Link>
      </div>
    </div>
  );
}
