import type { Metadata } from "next";
import Link from "next/link";
import { StartButton } from "@/components/Pages";
import { VideoPlayer } from "@/components/VideoPlayer";

export const metadata: Metadata = {
  title: "BC Dealer Didn't Disclose Accident Damage? Your Options | Geddit",
  description:
    "Found accident damage after buying a used car from a BC dealer? Check the $2,000 disclosure, history report and inspection, then write to the dealer, complain to the VSA, and see where a money claim goes.",
  alternates: { canonical: "/dealer-undisclosed-accident-bc" },
};

// Facts checked December 11, 2026 against the official sources linked on
// the page: VSA Buying Used and July 29, 2026 industry bulletin
// (cumulative damage exceeding $2,000, material facts, reasonable steps
// to investigate), VSA consumer complaints and complaint/claim/court
// pages, VSA Motor Dealer Customer Compensation Fund page, VSA curbers
// and private sales, CRT legislation page (most small claims up to
// $5,000), and BC government small claims (Provincial Court to $35,000).
// No limitation period, filing fee, or return deadline is stated because
// those were not verified on the pages opened for this build.
export default function Page() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
      <p className="text-xs font-bold uppercase tracking-widest text-terra">
        Auto · BC
      </p>
      <h1 className="mt-2 font-display text-4xl font-bold tracking-tight text-terra-dark">
        Dealer didn&apos;t tell you the car had been in an accident?
      </h1>
      <p className="mt-4 text-lg font-semibold">
        The disclosure box was blank. The history report wasn&apos;t.
      </p>

      <section className="mt-8 rounded-2xl border border-line bg-card p-6">
        <h2 className="font-display text-xl font-bold text-terra-dark">
          The quick answer
        </h2>
        <p className="mt-3 leading-relaxed text-ink/90">
          In BC, a licensed dealer&apos;s written sales agreement for a used
          vehicle must say if the vehicle sustained damage that cost more
          than $2,000 to repair. The Vehicle Sales Authority of BC (VSA)
          says that figure is cumulative damage, including accidents,
          vandalism, theft and windshield claims, and dealers must take
          reasonable steps to investigate a vehicle&apos;s history. A dealer
          must also disclose anything material to your decision to buy,
          which the VSA says could include salvage and rebuilt status,
          stolen and recovered history, damage under $2,000, or the actual
          amount of damage over $2,000.
        </p>
        <p className="mt-3 leading-relaxed text-ink/90">
          That does not make every surprise an automatic refund. BC has no
          general legal right to return a vehicle once you have taken
          possession, the damage may have been disclosed somewhere in the
          paperwork, and a history report can be incomplete or wrong. Start
          with the documents, give the dealer a fair chance to respond in
          writing, then use the VSA or a money claim if the record supports
          it.
        </p>
      </section>

      <div className="mt-8 rounded-2xl border border-line bg-card p-5 sm:p-6">
        <h2 className="font-display text-2xl font-bold tracking-tight text-terra-dark">
          Watch: The dealer hid the car&apos;s accident history
        </h2>
        <div className="mx-auto mt-5 w-full max-w-[300px]">
          <VideoPlayer
            src="/videos/dealer-undisclosed-accident-bc.mp4"
            poster="/videos/dealer-undisclosed-accident-bc-poster.jpg"
            label="Video: Dealer didn't tell you the car had been in an accident"
          />
        </div>
        <p className="mt-5 max-w-2xl text-[15px] leading-relaxed text-muted">
          Check the paperwork first. Licensed BC dealers must disclose
          cumulative damage costing more than $2,000 to repair.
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
          1. Read the purchase agreement before you accuse anyone
        </h2>
        <p className="mt-3 leading-relaxed text-ink/90">
          Find the damage declaration and every page you signed or initialled.
          Note exactly what it says about damage over $2,000, prior use,
          odometer accuracy, out-of-province registration, and any
          &ldquo;as is&rdquo; wording. The VSA says an as-is sale still
          carries a duty to disclose all known material defects at the time
          of the transaction, and the vehicle must still meet minimum safety
          standards. Keep the advertisement, texts and emails too. What you
          were told in writing matters more than a remembered conversation
          on the lot.
        </p>
      </section>

      <section className="mt-8">
        <h2 className="font-display text-2xl font-bold text-terra-dark">
          2. Get the history report, then check what it really proves
        </h2>
        <p className="mt-3 leading-relaxed text-ink/90">
          Use the vehicle identification number (VIN). The VSA points buyers
          to CARFAX Canada, which may show accident type, date and damage
          amount when known, and to ICBC reports, which may show title
          status and damage claimed through ICBC with dates and dollar
          values. Compare dates with the purchase date, add up cumulative
          damage carefully, and do not treat an estimate, a claim, and a
          completed repair bill as the same thing. A report that appeared
          after the sale, or damage from after you bought the car, tells a
          different story.
        </p>
      </section>

      <section className="mt-8">
        <h2 className="font-display text-2xl font-bold text-terra-dark">
          3. Get an independent inspection
        </h2>
        <p className="mt-3 leading-relaxed text-ink/90">
          Ask a qualified mechanic or body shop you choose for a written
          report on signs of prior repair, current safety or mechanical
          problems, and what can and cannot be dated. Photographs help. An
          inspection cannot always prove when damage happened or what the
          dealer knew, so ask the inspector to separate observations from
          opinions. If the car may be unsafe, deal with safety first and keep
          the invoice.
        </p>
      </section>

      <section className="mt-8">
        <h2 className="font-display text-2xl font-bold text-terra-dark">
          4. Write to the dealer once, clearly
        </h2>
        <p className="mt-3 leading-relaxed text-ink/90">
          The VSA expects you to try to resolve the issue with the dealer
          before a formal complaint. Send one calm written message and keep
          proof you sent it. A dealer who made a paperwork error may fix it,
          explain records you have not seen, or offer a repair, price
          adjustment or another settlement. Put any agreement in writing
          before you rely on it.
        </p>
        <div className="mt-4 rounded-2xl border border-line bg-card p-6">
          <h3 className="font-display text-lg font-bold text-terra-dark">
            Dealer letter outline
          </h3>
          <ul className="mt-3 list-disc space-y-2 pl-5 leading-relaxed">
            <li>Purchase date, vehicle, VIN, price and who sold it to you</li>
            <li>What the purchase agreement said, or did not say, about damage</li>
            <li>What the history report and inspection now show, with dates and amounts</li>
            <li>Why it mattered to your decision or to the price you paid</li>
            <li>The specific outcome you are asking for, and how you calculated any amount</li>
            <li>A reasonable reply date, and a request that the reply be in writing</li>
          </ul>
        </div>
      </section>

      <section className="mt-8">
        <h2 className="font-display text-2xl font-bold text-terra-dark">
          5. If that fails, complain to the VSA
        </h2>
        <p className="mt-3 leading-relaxed text-ink/90">
          The VSA investigates consumer complaints only where there is an
          alleged violation by a VSA licensee of the Motor Dealer Act and
          related regulations, and/or certain sections of the Business
          Practices and Consumer Protection Act, involving a covered motor
          vehicle, a licensed dealer, broker agent or salesperson, and a
          consumer transaction. It says its legislation is confined to
          transactions where there may have been deceptive or unconscionable
          conduct, or a failure to provide certain disclosures. Other
          contract disputes are left to alternative dispute resolution and
          the courts, and the VSA does not investigate complaints about
          deposits and dealer fees.
        </p>
        <p className="mt-3 leading-relaxed text-ink/90">
          There is no cost to file a VSA complaint. The VSA may first try
          dispute resolution through its My Self-Help and Connector tools.
          If a complete complaint may be within its authority, the dealer
          gets 10 business days to respond and you receive a copy of that
          response. The VSA published average times to an outcome of 83 days
          if no investigation is required, 163 days if an investigation is
          required, and 308 days if a Registrar hearing is required, so do
          not plan around a quick answer. It also warns that delays may
          affect eligibility because limitation periods apply.
        </p>
        <p className="mt-3 leading-relaxed text-ink/90">
          One sequencing warning from the VSA: it will usually suspend an
          investigation while a court is acting on the same dispute, and
          after a court ruling it cannot make a different decision on the
          matter. If you are considering both routes, get advice on order
          before filing in court.
        </p>
      </section>

      <section className="mt-8">
        <h2 className="font-display text-2xl font-bold text-terra-dark">
          6. Where a money claim goes in BC
        </h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 leading-relaxed">
          <li>
            <strong>$5,000 or less:</strong> the Civil Resolution Tribunal
            (CRT) has jurisdiction over most small claims up to $5,000.
          </li>
          <li>
            <strong>$5,001 to $35,000:</strong> Provincial Court, Small
            Claims. BC says the monetary jurisdiction for small claims cases
            in Provincial Court is $35,000.
          </li>
          <li>
            <strong>Over $35,000:</strong> get legal advice about BC Supreme
            Court and whether the amount claimed is worth the cost and risk.
          </li>
        </ul>
        <p className="mt-3 leading-relaxed text-ink/90">
          Work out the loss, not just the anger. The purchase price, the
          value with the damage known, repair costs, inspection costs and
          what you would have done differently are different numbers, and a
          tribunal or court will want evidence for the one you claim.
        </p>
        <p className="mt-3 leading-relaxed text-ink/90">
          The Motor Dealer Customer Compensation Fund is a last resort, not
          a general refund fund for undisclosed damage. The VSA says only
          some losses are covered, the maximum is $20,000 per eligible loss,
          you must be an individual who dealt with a BC licensed dealer for
          a vehicle used primarily for personal or family purposes, and you
          must first make a written demand the dealer refused or failed to
          pay. The demand must be made within 4 years of the transaction,
          and a claim is generally due within 120 days of that demand.
          Check the VSA eligibility pages before assuming an accident
          non-disclosure qualifies.
        </p>
      </section>

      <section className="mt-8">
        <h2 className="font-display text-2xl font-bold text-terra-dark">
          If you bought privately, it is a different problem
        </h2>
        <p className="mt-3 leading-relaxed text-ink/90">
          The dealer disclosure and VSA complaint route above is built around
          licensed dealers. The VSA says your options are very limited if
          things go wrong in a private sale and you will have to go to court
          to seek compensation. Written promises by the seller still matter,
          so keep them. If the &ldquo;private seller&rdquo; may really be an
          unlicensed dealer, often called a curber, report that concern to
          the VSA. Our{" "}
          <Link
            href="/post/buying-used-car-private-seller-bc"
            className="font-semibold text-terra-dark underline underline-offset-2"
          >
            private seller guide
          </Link>{" "}
          explains the checks that protect you before the next purchase.
        </p>
      </section>

      <section className="mt-8 rounded-2xl border border-line bg-card p-6">
        <h2 className="font-display text-xl font-bold text-terra-dark">
          Evidence checklist
        </h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 leading-relaxed">
          <li>Purchase agreement, every signed page, and the damage declaration</li>
          <li>Advertisement, listing screenshots, texts, emails and salesperson promises</li>
          <li>History report the dealer gave you, if any, and the one you obtained</li>
          <li>Independent inspection report, photos and repair estimates or invoices</li>
          <li>Financing, warranty, registration and payment records</li>
          <li>Your letter to the dealer, proof of sending, and the dealer&apos;s reply</li>
          <li>A dated timeline and a clear calculation of the amount you claim</li>
        </ul>
      </section>

      <section className="mt-8">
        <h2 className="font-display text-2xl font-bold text-terra-dark">
          What not to do
        </h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 leading-relaxed">
          <li>Do not stop loan or insurance payments without advice. The lender and insurer are usually separate from the dealer dispute.</li>
          <li>Do not repair away the evidence before photographing and inspecting it, unless safety requires it.</li>
          <li>Do not claim fraud in writing if the record only proves a missing disclosure.</li>
          <li>Do not sign a release or accept a settlement cheque you have not read.</li>
          <li>Do not file everywhere at once without checking how a court case affects a VSA investigation.</li>
        </ul>
      </section>

      <section className="mt-8">
        <h2 className="font-display text-2xl font-bold text-terra-dark">
          Official sources
        </h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 leading-relaxed">
          <li><a href="https://vsabc.ca/consumers/get-information-about-vehicle-purchasing/buying-a-vehicle/buying-used/" className="font-semibold text-terra-dark underline underline-offset-2">VSA, Buying Used</a></li>
          <li><a href="https://vsabc.ca/salespeople/salesperson-resources/bulletins-alerts/vsa-industry-bulletin-july-29/" className="font-semibold text-terra-dark underline underline-offset-2">VSA industry bulletin, July 29, 2026, non-disclosure of damage</a></li>
          <li><a href="https://vsabc.ca/consumers/get-information-about-vehicle-purchasing/consumer-protection-facts/consumer-complaints/" className="font-semibold text-terra-dark underline underline-offset-2">VSA, Consumer Complaints</a></li>
          <li><a href="https://vsabc.ca/consumers/get-information-about-vehicle-purchasing/consumer-protection-facts/complaint-claim-or-court-action/" className="font-semibold text-terra-dark underline underline-offset-2">VSA, Complaint, Claim or Court Action</a></li>
          <li><a href="https://vsabc.ca/consumers/find-help-for-your-issue/make-a-compensation-fund-claim/" className="font-semibold text-terra-dark underline underline-offset-2">VSA, Motor Dealer Customer Compensation Fund</a></li>
          <li><a href="https://vsabc.ca/consumers/get-information-about-vehicle-purchasing/buying-a-vehicle/curbers-and-private-sales/" className="font-semibold text-terra-dark underline underline-offset-2">VSA, Curbers and Private Sales</a></li>
          <li><a href="https://civilresolutionbc.ca/resources/legislation/" className="font-semibold text-terra-dark underline underline-offset-2">Civil Resolution Tribunal, legislation and small claims limit</a></li>
          <li><a href="https://www2.gov.bc.ca/gov/content/justice/courthouse-services/small-claims" className="font-semibold text-terra-dark underline underline-offset-2">BC government, Small claims court</a></li>
        </ul>
        <p className="mt-3 leading-relaxed text-ink/90">
          Related Geddit pages:{" "}
          <Link href="/auto" className="font-semibold text-terra-dark underline underline-offset-2">Auto problems in BC</Link>,{" "}
          <Link href="/buying-a-used-vehicle" className="font-semibold text-terra-dark underline underline-offset-2">buying a used vehicle checklist</Link>, and{" "}
          <Link href="/post/buying-used-car-bc-7-checks-before-you-pay" className="font-semibold text-terra-dark underline underline-offset-2">7 checks before you pay</Link>.
        </p>
      </section>

      <section className="mt-8 rounded-2xl border border-line bg-card p-6">
        <h2 className="font-display text-xl font-bold text-terra-dark">
          Want the steps sorted for your car?
        </h2>
        <p className="mt-3 leading-relaxed text-ink/90">
          Start with Geddit&apos;s free questionnaire. If you want more, the
          optional Quick Plan is $15 one time and helps organize your facts,
          records, questions and practical next steps into a personalized
          action plan, with an editable message and a downloadable
          checklist. It does not guarantee a refund, decide what the dealer
          knew, or replace the VSA, a mechanic, a lawyer, or a tribunal or
          court.
        </p>
      </section>

      <p className="mt-8 text-sm leading-relaxed text-ink/70">
        General information, not legal advice. This page is general
        information about British Columbia rules. It is not legal, tax,
        financial, mechanical or other professional advice, and it does not
        cover every exception. If a deadline is running or a large amount is
        at stake, get advice promptly from a qualified professional or the
        official body named above. Sources checked December 11, 2026.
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
