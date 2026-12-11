export type Category = {
  slug: string;
  title: string;
  heading: string;
  kicker?: string;
  tagline?: string;
  intro: string;
  issuesHeading: string;
  issues: string[];
  gatherHeading: string;
  gather: string[];
  problems?: { href: string; label: string; blurb: string }[];
};

export const CATEGORIES: Category[] = [
  {
    slug: "home-property",
    title: "Home & Property Help | Practical Action Plans | Geddit",
    heading: "Home & Property",
    intro:
      "Whether you're dealing with a difficult renovation, a contractor dispute, or a home warranty claim, Geddit helps you organize your facts and decide what to do next.",
    issuesHeading: "Common Issues",
    issues: [
      "Contractor abandoned the work",
      "Substandard renovation quality",
      "Warranty repair refusals",
      "Property line or fencing disputes",
      "Landscaping project failures",
    ],
    gatherHeading: "What to Gather",
    gather: [
      "Signed contracts and quotes",
      "Before and after photos",
      "Proof of payments",
      "Email and text correspondence",
      "Building permits and inspections",
    ],
    problems: [
      {
        href: "/contractor-deposit-disappeared",
        label: "Contractor took your deposit and disappeared?",
        blurb: "The BC steps in order: freeze the record, one written demand, card dispute, Consumer Protection BC, and where a money claim goes.",
      },
      {
        href: "/furnace-contract-at-my-door-bc",
        label: "Signed a furnace contract at your door?",
        blurb: "BC's August 2026 direct-sales ban, the narrow exceptions, 10-day cancellation, and seller-arranged financing.",
      },
    ],
  },
  {
    slug: "auto",
    title: "Car Problems and Solutions | Action Plans | Geddit",
    heading: "Auto",
    intro:
      "Geddit provides practical help with car problems and solutions, whether you're dealing with a difficult vehicle purchase, unexpected repair costs, mechanical issues, or a warranty dispute. We help you organize the information, understand your options, and decide what to do next.",
    issuesHeading: "Common Car Problems and Solutions",
    issues: [
      "Hidden damage found post-purchase",
      "Confusing or inflated repair bills",
      "Recurring mechanical faults",
      "Denied warranty coverage",
      "Misleading or deceptive sale terms",
    ],
    gatherHeading: "What to Gather",
    gather: [
      "VIN and original listing",
      "Sale agreement",
      "Vehicle history reports",
      "Repair invoices",
      "Detailed photos",
      "All correspondence",
      "A clear timeline of the automotive events",
    ],
    problems: [
      {
        href: "/icbc-says-im-at-fault",
        label: "ICBC says you're at fault, but you're not?",
        blurb: "How a responsibility assessment is reviewed in BC, the evidence that matters, and the deadline to calendar.",
      },
      {
        href: "/dealer-undisclosed-accident-bc",
        label: "Dealer didn't tell you the car had been in an accident?",
        blurb: "BC dealer disclosure duties, the documents to compare, a dealer letter, and the Vehicle Sales Authority complaint route.",
      },
    ],
  },
  {
    slug: "consumer",
    title: "Consumer Problems | Practical Action Plans | Geddit",
    heading: "Consumer",
    kicker: "Consumer Rights",
    intro:
      "If you are facing problems with a purchase, faulty merchandise, or recurring charges, Geddit provides the framework you need to assert your position and reach a fair outcome.",
    issuesHeading: "Typical Issues",
    issues: [
      "Receiving goods that are broken or incorrect",
      "Businesses ignoring valid warranty claims",
      "Hidden fees or recurring billing errors",
      "Rejection of legitimate refund requests",
      "Challenges ending a subscription agreement",
    ],
    gatherHeading: "Essential Proof",
    gather: [
      "Original sales receipts or digital invoices",
      "Clear imagery of the defect or damage",
      "Official order confirmations and shipping documents",
      "Relevant store rules and service terms",
      "Copies of all help desk correspondence",
    ],
    problems: [
      {
        href: "/subscription-renewed-without-warning-bc",
        label: "Subscription renewed without warning?",
        blurb: "BC's August 2026 auto-renewal rules, 60-day terms, cancellation notice, and pro-rated refunds.",
      },
    ],
  },
  {
    slug: "work",
    title: "Workplace Problems | Practical Action Plans | Geddit",
    heading: "Work",
    kicker: "Work & Employment",
    tagline: "Navigate your professional rights with clarity.",
    intro:
      "Geddit assists you in organizing the necessary documentation for employment disputes so you can approach them with confidence.",
    issuesHeading: "Common Topics",
    issues: [
      "Issues regarding unpaid wages",
      "Overtime compensation",
      "Harassment",
      "Dismissal",
      "Safety at the workplace",
    ],
    gatherHeading: "Gathering Evidence",
    gather: [
      "Collect contracts",
      "Payslips",
      "Work schedules",
      "Workplace policy manuals",
      "Copies of relevant communication",
    ],
    problems: [
      {
        href: "/final-paycheque-not-arrived-bc",
        label: "Fired and your final paycheque hasn't arrived?",
        blurb: "BC's 48-hour final pay rule, what counts as final wages, deductions, and the Employment Standards complaint.",
      },
    ],
  },
  {
    slug: "renting",
    title: "Renting Problems | Practical Action Plans | Geddit",
    heading: "Renting",
    kicker: "Renting Affairs",
    intro:
      "Navigating landlord disagreements, deposit claims, or maintenance delays requires clarity. Geddit empowers tenants by helping you organize facts for any dispute.",
    issuesHeading: "Common Issues",
    issues: [
      "Unfair deposit deductions or withholding",
      "Neglected maintenance and repairs",
      "Disputed tenancy service charges",
      "Notice period disagreements",
      "Condition and inventory conflicts",
    ],
    gatherHeading: "Records to Collect",
    gather: [
      "Signed lease",
      "Rent and deposit receipts",
      "Dated photos and inspection reports",
      "Written notices and messages",
      "Timeline of events",
    ],
  },
];

export type PreventionSection = {
  heading?: string;
  paragraphs?: string[];
  items?: string[];
};

export type Prevention = {
  slug: string;
  title: string;
  heading: string;
  sections: PreventionSection[];
};

export const PREVENTION: Prevention[] = [
  {
    slug: "hiring-a-contractor",
    title: "Hiring a Contractor in BC | Free Checklist | Geddit",
    heading: "Hiring a Contractor",
    sections: [
      {
        heading: "Contractor Guidance",
        paragraphs: [
          "Note: Provides general info—not legal advice.",
          "Selecting the right professional is essential for success. Use this expanded guide to vet candidates and maintain records before work starts.",
        ],
        items: [
          "Verify business registration and active licenses.",
          "Request proof of worker compensation and liability insurance.",
          "Check references from three recent builds.",
          "Secure a detailed, written scope of work and fixed-price quote.",
          "Establish clear project milestones for progress tracking.",
          "Require written approval for any changes to the original plan.",
          "Maintain a file of all receipts for materials and labor.",
          "Define a payment schedule based on progress milestones, never paying fully upfront.",
          "Confirm start and completion dates in writing.",
        ],
      },
    ],
  },
  {
    slug: "buying-a-used-vehicle",
    title: "Used Car Buying Checklist BC | Free Guide | Geddit",
    heading: "Buying a Used Vehicle",
    sections: [
      {
        heading: "Essential Used Car Buying Checklist",
        paragraphs: [
          "Our used car buying checklist helps you evaluate a vehicle's condition, identify potential problems, and make a more informed purchasing decision. Use it alongside an independent mechanic's inspection before buying a used vehicle.",
        ],
      },
      {
        heading: "Used Car Buying Checklist: Inspection & Test Drive",
        items: [
          "Prioritize an independent mechanic inspection to identify hidden flaws.",
          "Conduct a proper test drive to check handling, braking, and transmission shifts.",
          "Listen for rattles and feel for vibrations on various road surfaces.",
          "Ensure the vehicle starts smoothly and the engine temperature remains stable during the entire drive.",
        ],
      },
      {
        heading: "Condition Check",
        items: [
          "Scan for rust on the chassis and door edges.",
          "Look for mismatched paint or uneven body gaps that signal past impacts.",
          "Verify all exterior lighting works correctly.",
          "Check that the tire tread is deep and wearing evenly, as strange patterns suggest poor alignment or suspension trouble.",
        ],
      },
      {
        heading: "Function & Comfort",
        items: [
          "Run the HVAC system to test cooling and heating speed.",
          "Sniff for mildew or stale odors indicative of water damage.",
          "Confirm the odometer aligns with the service log.",
          "Test every electronic feature, including the infotainment system, power windows, and safety sensors.",
        ],
      },
      {
        heading: "Finalizing the Deal",
        items: [
          "Confirm the total price and all sale terms in writing before you agree.",
          "Cross-reference the VIN on the car with the title.",
          "Review the full maintenance log and verify the seller's ID against the registration.",
          "Ensure no liens remain on the vehicle history report.",
        ],
      },
    ],
  },
  {
    slug: "signing-an-agreement",
    title: "Signing an Agreement in BC | Free Checklist | Geddit",
    heading: "Signing an Agreement",
    sections: [
      {
        paragraphs: [
          "Verify every detail using this checklist to protect your rights before you put your signature on any new contract.",
          "Disclaimer: This document is for general information only and does not constitute legal advice.",
        ],
        items: [
          "Identify all legal parties involved.",
          "Verify the specific scope and deliverables.",
          "Review all fees, taxes, deposits, and payment dates.",
          "Check start/end dates and renewal terms.",
          "Read cancellation, termination, and refund policies.",
          "Ask about any unclear clauses.",
          "Get all promises and changes in writing.",
          "Keep a full signed copy for your records.",
          "Consider seeking qualified professional advice if you are unsure.",
        ],
      },
    ],
  },
  {
    slug: "moving-out",
    title: "Moving Out Checklist BC | Free Tenant Guide | Geddit",
    heading: "Moving Out",
    sections: [
      {
        paragraphs: [
          "GENERAL INFORMATION ONLY: The information provided below is for general organizational purposes and is not legal advice. We recommend consulting a qualified professional for your specific situation.",
        ],
      },
      {
        heading: "Moving Out Checklist: Protect Your Security Deposit",
        paragraphs: [
          "Utilize this guided workflow to secure your deposit and record your property's final state before handing over access to the landlord or management.",
        ],
        items: [
          "Submit written notice according to local requirements.",
          "Sanitize all surfaces, including wood trim and windows.",
          "Clean out all appliances and storage units.",
          "Review your lease or instructions before patching holes to ensure repairs match agreed standards.",
          "Clear and wash all flooring.",
          "Document the final state of all rooms with high-quality media.",
          "Confirm all lights function.",
          "Formally provide a forwarding address.",
          "Keep all deposit and rent payment records.",
          "Arrange a walk-through to sign off on the condition.",
          "Return all access devices and obtain a written receipt for keys.",
        ],
      },
      {
        heading: "Leaving Your Home: Deposit Safeguard List",
        paragraphs: [
          "Use this guided checklist to protect your security deposit and document your property's condition before returning possession to your landlord or property manager.",
        ],
        items: [
          "Submit written notice according to local requirements.",
          "Sanitize all surfaces, including wood trim and windows.",
          "Clean out all appliances and storage units.",
          "Review your lease or instructions before patching holes to ensure repairs match agreed standards.",
          "Clear and wash all flooring.",
          "Document the final state of all rooms with high-quality photos or video.",
          "Confirm all lights function.",
          "Formally provide a forwarding address.",
          "Keep all deposit and rent payment records.",
          "Arrange a walk-through to sign off on the condition.",
          "Return all access devices and obtain a written receipt for keys.",
        ],
      },
    ],
  },
];
