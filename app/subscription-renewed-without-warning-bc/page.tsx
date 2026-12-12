import type { Metadata } from "next";
import Link from "next/link";
import { StartButton } from "@/components/Pages";
import { VideoPlayer } from "@/components/VideoPlayer";

export const metadata: Metadata = {
  title: "Subscription Auto-Renewed Without Warning in BC | Geddit",
  description:
    "BC's August 1, 2026 automatic-renewal rules: which contracts they cover, 60-day terms, 30-to-60-day notice for longer renewals, cancellation and pro-rated refunds.",
  alternates: { canonical: "/subscription-renewed-without-warning-bc" },
};

// Facts checked December 11, 2026 against official sources only:
// BPCPA Part 4 ss. 17, 25.1, 25.2, 54-56, s. 203.002 transitional rule,
// Consumer Contracts Regulation, BC gov Aug 2026 release, Consumer
// Protection BC. No promise of full refund for short renewals or missing
// notice; gyms/fitness excluded from s. 25.1.
export default function Page() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
      <p className="text-xs font-bold uppercase tracking-widest text-terra">Consumer · BC</p>
      <h1 className="mt-2 font-display text-4xl font-bold tracking-tight text-terra-dark">
        My subscription renewed without warning, or they won&apos;t let me cancel
      </h1>
      <p className="mt-4 text-lg font-semibold">BC changed the auto-renewal rules on August 1, 2026. The date of your contract decides a lot.</p>
      <p className="mt-4 leading-relaxed text-ink/90">
        The quick answer: the new rules in Part 4 of the Business Practices
        and Consumer Protection Act apply to contracts entered into on or after
        August 1, 2026. For an older contract, the former rules generally
        continue until the contract is renewed after August 1, 2026, when
        section 203.002(2) removes that grandfathering. Section 25.1 then
        regulates automatic-renewal provisions. It is not a general right to
        cancel every subscription in its initial fixed term, and penalty-free
        cancellation is not always a refund.
      </p>

      <div className="mt-8 rounded-2xl border border-line bg-card p-5 sm:p-6">
        <h2 className="font-display text-2xl font-bold tracking-tight text-terra-dark">
          Watch: Your subscription renewed without warning
        </h2>
        <div className="mx-auto mt-5 w-full max-w-[300px]">
          <VideoPlayer
            src="/videos/subscription-renewed-without-warning-bc.mp4"
            poster="/videos/subscription-renewed-without-warning-bc-poster.jpg"
            label="Video: Your subscription renewed without warning in BC"
          />
        </div>
        <p className="mt-5 max-w-2xl text-[15px] leading-relaxed text-muted">
          BC changed the auto-renewal rules on August 1, 2026, and the date
          of your contract decides a lot. A renewal term over 60 days needs
          notice 30 to 60 days before the renewal date.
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
        <h2 className="font-display text-2xl font-bold text-terra-dark">1. Check whether these rules cover you</h2>
        <p className="mt-3 leading-relaxed text-ink/90">
          A subscription contract is generally a future performance contract
          for goods or services supplied on a continuing basis, for personal,
          family or household purposes. Contracts under a prescribed cumulative
          $50 threshold, before taxes and certain other costs, are excluded.
          Fitness and other personal services contracts are not subscription
          contracts under section 17, so do not use this page for a gym.
          Time-shares and prepaid purchase cards are also separate.
        </p>
        <p className="mt-3 leading-relaxed text-ink/90">
          Write down when you first entered the contract, each renewal date,
          the renewal term length, and the amount charged. &ldquo;Renewed&rdquo;
          is the word in the transitional rule, not merely repriced.
        </p>
      </section>

      <section className="mt-8">
        <h2 className="font-display text-2xl font-bold text-terra-dark">2. Renewal term of 60 days or less</h2>
        <p className="mt-3 leading-relaxed text-ink/90">
          Under section 25.1(1), an automatic-renewal provision for a term of
          60 days or less is void unless the contract lets you cancel the
          renewal at any time, before or after the renewal date, without charge
          or other penalty. There is no 30-to-60-day advance warning required
          for these short renewals, and Consumer Protection BC says you will
          not receive a refund for unused time on a renewal of 60 days or less.
          A monthly plan you forgot is therefore different from an annual one.
        </p>
      </section>

      <section className="mt-8">
        <h2 className="font-display text-2xl font-bold text-terra-dark">3. Renewal term over 60 days</h2>
        <p className="mt-3 leading-relaxed text-ink/90">
          Under section 25.1(2), the automatic-renewal provision is void unless
          both conditions are met. The contract must let you cancel at any time,
          with no charge or penalty before renewal and a prescribed refund if
          you cancel after. And the supplier must give notice not more than 60
          days and not less than 30 days before the renewal date, stating the
          renewal date, your cancellation right, how to cancel, and that it
          will renew if you do not respond. The supplier may use any manner
          that enables it to prove you received the notice.
        </p>
        <p className="mt-3 leading-relaxed text-ink/90">
          If you cancel after a longer renewal, the supplier must within 15
          days after your cancellation notice refund a prescribed, generally
          pro-rated portion for the unused part, based on unused days or units.
          That is not a guaranteed full refund, and missing notice does not
          automatically mean every amount ever paid comes back. Ask the supplier
          to prove the notice it says it sent.
        </p>
      </section>

      <section className="mt-8">
        <h2 className="font-display text-2xl font-bold text-terra-dark">4. Price or term changed on you?</h2>
        <p className="mt-3 leading-relaxed text-ink/90">
          Section 25.2 limits unilateral amendments. Generally the provisions
          that may change must have been identified when you entered the
          contract, and the supplier must give provably received notice 30 to
          60 days before the change takes effect, with the amended text and a
          clear explanation. If a unilateral amendment increases your obligation
          or reduces the supplier&apos;s, you may cancel at any time without
          charge or other penalty. That subsection does not itself set a refund
          formula.
        </p>
      </section>

      <section className="mt-8 rounded-2xl border border-line bg-card p-6">
        <h2 className="font-display text-xl font-bold text-terra-dark">An outline for the cancellation notice</h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 leading-relaxed">
          <li>Your name, account, contract date, renewal date and amount charged</li>
          <li>One clear sentence that you are cancelling, and the reason</li>
          <li>The rule you are relying on, for example section 25.1 and the term length</li>
          <li>If no warning arrived for a term over 60 days, a request that they prove receipt</li>
          <li>The refund portion you are asking for, with unused days shown</li>
          <li>A request to cancel future payments or charges and confirm in writing</li>
        </ul>
        <p className="mt-3 leading-relaxed text-ink/90">
          Section 54 allows any method that permits evidence of cancellation on
          a specific date, including email or registered mail to the supplier or
          the contract&apos;s cancellation address. Notice other than in person
          is deemed given when sent. Keep the sent copy and screenshots.
        </p>
      </section>

      <section className="mt-8">
        <h2 className="font-display text-2xl font-bold text-terra-dark">5. If they refuse</h2>
        <p className="mt-3 leading-relaxed text-ink/90">
          If a contract is cancelled under Part 4, section 56 says the supplier
          must cancel future payments or charges you authorized. A required
          refund that is not provided may be recovered as a debt due under
          section 55. Consumer Protection BC asks you to try the business first
          and gather documents; a complaint does not guarantee a case will be
          opened or an individual refund obtained. The Civil Resolution Tribunal
          handles most small claims up to $5,000. You can also ask your card
          issuer about its own dispute process, but the Act&apos;s card-reversal
          rule is narrow and is not a general chargeback right for every renewal.
        </p>
      </section>

      <section className="mt-8 rounded-2xl border border-line bg-card p-6">
        <h2 className="font-display text-xl font-bold text-terra-dark">Evidence to gather</h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 leading-relaxed">
          <li>Original contract, terms and date you entered it</li>
          <li>Renewal dates, term length, charges and bank or card records</li>
          <li>Any renewal warning, or a note that none arrived</li>
          <li>Cancellation screens, chat transcripts and reference numbers</li>
          <li>Your cancellation notice and proof of when it was sent</li>
        </ul>
      </section>

      <section className="mt-8">
        <h2 className="font-display text-2xl font-bold text-terra-dark">What not to do</h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 leading-relaxed">
          <li>Do not claim a monthly plan needed a 30-to-60-day warning. It did not under section 25.1(1).</li>
          <li>Do not demand a full refund as automatic. Work out the unused portion.</li>
          <li>Do not cancel only in a chat window you cannot prove later. Follow up in writing.</li>
          <li>Do not use this page for a gym, utility, free trial or app-store billing without checking the separate rules.</li>
        </ul>
      </section>

      <section className="mt-8">
        <h2 className="font-display text-2xl font-bold text-terra-dark">Official sources</h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 leading-relaxed">
          <li><a href="https://www.bclaws.gov.bc.ca/civix/document/id/lc/statreg/04002_04" className="font-semibold text-terra-dark underline underline-offset-2">Business Practices and Consumer Protection Act, Part 4 (BC Laws)</a></li>
          <li><a href="https://www.bclaws.gov.bc.ca/civix/document/id/lc/statreg/272_2004" className="font-semibold text-terra-dark underline underline-offset-2">Consumer Contracts Regulation (BC Laws)</a></li>
          <li><a href="https://news.gov.bc.ca/releases/2026AG0057-000915" className="font-semibold text-terra-dark underline underline-offset-2">BC government: August 2026 consumer contract changes</a></li>
          <li><a href="https://consumerprotectionbc.ca/have-a-complaint" className="font-semibold text-terra-dark underline underline-offset-2">Consumer Protection BC: have a complaint</a></li>
        </ul>
        <p className="mt-3 leading-relaxed text-ink/90">
          More consumer problems are on the <Link href="/consumer" className="font-semibold text-terra-dark underline underline-offset-2">Consumer page</Link>. Before the next agreement, run the <Link href="/signing-an-agreement" className="font-semibold text-terra-dark underline underline-offset-2">signing an agreement checklist</Link>.
        </p>
      </section>

      <section className="mt-8 rounded-2xl border border-line bg-card p-6">
        <h2 className="font-display text-xl font-bold text-terra-dark">Is the amount worth a plan?</h2>
        <p className="mt-3 leading-relaxed text-ink/90">
          Start with the free questionnaire at app.geddit.ca. For a small monthly
          charge, the free page may be all you need. Where the amount justifies
          it, the optional Quick Plan is a one-time $15 plan that personalizes
          the dates, refund portion and next message.
        </p>
      </section>

      <p className="mt-8 text-sm leading-relaxed text-ink/70">
        General information, not legal advice. Contract date, type, term and
        threshold decide which rules apply, and this page does not cover every
        exception. Check the official sources above. Sources checked December 11, 2026.
      </p>
      <div className="mt-8 flex flex-wrap items-center gap-4">
        <StartButton />
        <Link href="/consumer" className="font-semibold text-terra-dark underline underline-offset-2">Back to Consumer</Link>
      </div>
    </div>
  );
}
