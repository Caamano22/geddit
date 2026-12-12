import type { Metadata } from "next";
import Link from "next/link";
import { StartButton } from "@/components/Pages";
import { VideoPlayer } from "@/components/VideoPlayer";

export const metadata: Metadata = {
  title: "Door-to-Door Furnace Contract in BC: Is It Binding? | Geddit",
  description:
    "BC banned most direct sales of furnaces and similar home equipment on August 1, 2026. The exceptions, 10-day cancellation, financing, deposits and complaint routes.",
  alternates: { canonical: "/furnace-contract-at-my-door-bc" },
};

// Facts checked December 11, 2026 against official sources only:
// BPCPA ss. 17, 20, 20.1, 21, 27-28, 54-56, 173.1, 203.002-203.003,
// Consumer Contracts Regulation ss. 4-5.2, BC gov release, Consumer
// Protection BC. No unconditional refund/removal promise.
export default function Page() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
      <p className="text-xs font-bold uppercase tracking-widest text-terra">Home &amp; Property · BC</p>
      <h1 className="mt-2 font-display text-4xl font-bold tracking-tight text-terra-dark">
        I signed a furnace contract at my door
      </h1>
      <p className="mt-4 text-lg font-semibold">Sold a furnace at your door in BC? Read this before the install.</p>
      <p className="mt-4 leading-relaxed text-ink/90">
        The quick answer: since August 1, 2026, section 20.1 of BC&apos;s
        Business Practices and Consumer Protection Act generally bans direct
        sales of furnaces, air conditioners, water heaters, duct cleaning, home
        security systems, water treatment, windows, energy audits, heat pumps,
        solar systems and related parts or services. A banned direct sales
        contract is not binding on the consumer. But the date, place and how the
        meeting came about matter, and &ldquo;not binding&rdquo; is not an
        automatic promise of a refund in 15 days, free equipment or free removal.
      </p>

      <div className="mt-8 rounded-2xl border border-line bg-card p-5 sm:p-6">
        <h2 className="font-display text-2xl font-bold tracking-tight text-terra-dark">
          Watch: You signed a furnace contract at your door
        </h2>
        <div className="mx-auto mt-5 w-full max-w-[300px]">
          <VideoPlayer
            src="/videos/furnace-contract-at-my-door-bc.mp4"
            poster="/videos/furnace-contract-at-my-door-bc-poster.jpg"
            label="Video: You signed a furnace contract at your door in BC"
          />
        </div>
        <p className="mt-5 max-w-2xl text-[15px] leading-relaxed text-muted">
          Since August 1, 2026, most door-to-door furnace sales are banned
          in BC, and a banned contract is not binding on you. But the date
          matters, because the ban is not retroactive.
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
        <h2 className="font-display text-2xl font-bold text-terra-dark">1. Check the date and where it was signed</h2>
        <p className="mt-3 leading-relaxed text-ink/90">
          The new ban is not retroactive. Contracts entered into before August 1,
          2026 generally stay under the former Part 4, unless renewed after the
          new section came into force. A direct sales contract is broader than
          your home: generally a consumer contract entered into in person at a
          place other than the supplier&apos;s permanent place of business,
          subject to exclusions and a prescribed $50 threshold.
        </p>
      </section>

      <section className="mt-8">
        <h2 className="font-display text-2xl font-bold text-terra-dark">2. Was there a real exception?</h2>
        <p className="mt-3 leading-relaxed text-ink/90">
          The invited-home exception is narrow. It can exempt the supplier from
          the product ban only if you invited them to your residence for the
          purpose of entering the contract, after they first contacted you other
          than in person at the residence or by telephone, or after you initiated
          communication. A door knock followed by an &ldquo;invitation,&rdquo; a
          prior relationship alone, or an ordinary HVAC licence is not a general
          exception. The exception also does not apply during an energy audit at
          your home. Temporary locations such as trade shows have their own rule,
          and cancellation and credit rules can still apply.
        </p>
        <p className="mt-3 leading-relaxed text-ink/90">
          Write down exactly how contact started, who called or knocked first,
          what was said, and where you signed. That sequence is the case.
        </p>
      </section>

      <section className="mt-8">
        <h2 className="font-display text-2xl font-bold text-terra-dark">3. Use the 10-day cancellation clock if you have it</h2>
        <p className="mt-3 leading-relaxed text-ink/90">
          Section 21(1) lets a consumer cancel a direct sales contract by giving
          notice not later than 10 days after the date they receive a copy of the
          contract. The Act says 10 days, not business days, and no reason is
          required for that right. Section 54 allows any method that permits
          evidence of cancellation on a specific date, including email or
          registered mail. Notice other than in person is deemed given when sent.
          If you are inside 10 days, do not spend them debating on the phone.
        </p>
        <p className="mt-3 leading-relaxed text-ink/90">
          Also check the copy and deposit. The supplier must give you a copy when
          the contract is entered into. It is not binding if no copy is given
          then, or if the supplier requires a down payment over the lesser of
          $100 and 10% of the total price. Longer one-year grounds can exist for
          missing required information and other specified failures.
        </p>
      </section>

      <section className="mt-8 rounded-2xl border border-line bg-card p-6">
        <h2 className="font-display text-xl font-bold text-terra-dark">An outline for the written notice</h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 leading-relaxed">
          <li>Your name, address, contract date, date you received a copy, and product</li>
          <li>How contact started and where the contract was signed</li>
          <li>One clear sentence cancelling under Part 4, if you are in time, and noting section 20.1 if the sale was banned</li>
          <li>Deposit and any financing the supplier arranged, named exactly</li>
          <li>A request for refund, cancellation of future charges, and return instructions</li>
          <li>A request for written confirmation, with your sent copy kept</li>
        </ul>
      </section>

      <section className="mt-8">
        <h2 className="font-display text-2xl font-bold text-terra-dark">4. Financing arranged by the seller</h2>
        <p className="mt-3 leading-relaxed text-ink/90">
          Section 20.1(2) says a supplier must not extend or arrange credit, or
          offer to, for a direct sales contract. If the supplier does extend or
          arrange it, section 20.1(4) says both the direct sales contract and the
          credit agreement are not binding on the consumer. Consumer Protection
          BC notes you can still choose your own credit card; the seller cannot
          arrange that credit. Independently obtained financing is not
          automatically wiped out, so identify who arranged what.
        </p>
      </section>

      <section className="mt-8">
        <h2 className="font-display text-2xl font-bold text-terra-dark">5. Refunds, installed equipment and complaints</h2>
        <p className="mt-3 leading-relaxed text-ink/90">
          Where a direct sales contract is cancelled under Part 4, sections 27
          and 28 set refund and return machinery, including supplier return
          instructions within 15 days after cancellation notice. Section 21(5)
          can let you retain delivered goods until money paid is refunded. These
          provisions need to be read together. Section 20.1 itself does not set a
          deadline for removing an installed furnace, restoring an old one, or
          refunding merely because a contract is not binding, and a court or
          tribunal can order a consumer bound in part if the opposite would be
          unjust. For a banned sale, Consumer Protection BC says submit a
          complaint so it can advise on next steps.
        </p>
        <p className="mt-3 leading-relaxed text-ink/90">
          A complaint does not guarantee a case will be opened. Money routes
          include the Civil Resolution Tribunal up to $5,000 and Small Claims up
          to $35,000. If equipment is installed, financing is large, or heat is
          at risk, get advice promptly rather than removing anything yourself.
        </p>
      </section>

      <section className="mt-8 rounded-2xl border border-line bg-card p-6">
        <h2 className="font-display text-xl font-bold text-terra-dark">Evidence to gather</h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 leading-relaxed">
          <li>Full contract, copy date, quotes and financing documents</li>
          <li>How contact started: door knock, call, ad, email or your inquiry</li>
          <li>Names, business cards, texts, emails and call records</li>
          <li>Deposit and payment records</li>
          <li>Photos of old and new equipment, install dates and condition</li>
          <li>Your cancellation notice and proof it was sent</li>
        </ul>
      </section>

      <section className="mt-8">
        <h2 className="font-display text-2xl font-bold text-terra-dark">What not to do</h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 leading-relaxed">
          <li>Do not let an install date rush you past the 10 days after receiving a copy.</li>
          <li>Do not assume a pre-August 1, 2026 contract is covered by the new ban.</li>
          <li>Do not promise yourself free equipment, free removal or credit-report cleanup.</li>
          <li>Do not simply stop every payment without written notice and advice on the financing.</li>
        </ul>
      </section>

      <section className="mt-8">
        <h2 className="font-display text-2xl font-bold text-terra-dark">Official sources</h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 leading-relaxed">
          <li><a href="https://www.bclaws.gov.bc.ca/civix/document/id/lc/statreg/04002_04" className="font-semibold text-terra-dark underline underline-offset-2">Business Practices and Consumer Protection Act, Part 4 (BC Laws)</a></li>
          <li><a href="https://www.bclaws.gov.bc.ca/civix/document/id/lc/statreg/272_2004" className="font-semibold text-terra-dark underline underline-offset-2">Consumer Contracts Regulation (BC Laws)</a></li>
          <li><a href="https://www.consumerprotectionbc.ca/consumer-help/consumer-information-door-door-sales/" className="font-semibold text-terra-dark underline underline-offset-2">Consumer Protection BC: door-to-door sales</a></li>
          <li><a href="https://consumerprotectionbc.ca/have-a-complaint" className="font-semibold text-terra-dark underline underline-offset-2">Consumer Protection BC: have a complaint</a></li>
        </ul>
        <p className="mt-3 leading-relaxed text-ink/90">
          Related: <Link href="/contractor-deposit-disappeared" className="font-semibold text-terra-dark underline underline-offset-2">contractor took your deposit</Link>, <Link href="/hiring-a-contractor" className="font-semibold text-terra-dark underline underline-offset-2">hiring a contractor checklist</Link>, and <Link href="/home-property" className="font-semibold text-terra-dark underline underline-offset-2">Home &amp; Property</Link>.
        </p>
      </section>

      <section className="mt-8 rounded-2xl border border-line bg-card p-6">
        <h2 className="font-display text-xl font-bold text-terra-dark">Want the dates and documents in order?</h2>
        <p className="mt-3 leading-relaxed text-ink/90">
          Start with the free questionnaire at app.geddit.ca. If you want more,
          the optional Quick Plan is a one-time $15 plan that personalizes the
          timeline, evidence and next message around how the sale happened. It is
          an organizing tool, not legal advice.
        </p>
      </section>

      <p className="mt-8 text-sm leading-relaxed text-ink/70">
        General information, not legal advice. Date, place, invitation,
        financing and installation change the answer, and this page does not
        cover every exception. Check the official sources above and get advice
        promptly if a clock is running. Sources checked December 11, 2026.
      </p>
      <div className="mt-8 flex flex-wrap items-center gap-4">
        <StartButton />
        <Link href="/home-property" className="font-semibold text-terra-dark underline underline-offset-2">Back to Home &amp; Property</Link>
      </div>
    </div>
  );
}
