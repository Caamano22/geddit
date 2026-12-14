import Link from "next/link";

const SIBLINGS = [
  {
    name: "AskEmAll",
    url: "https://www.askemall.com",
    blurb: "One question, several AI answers side by side.",
  },
  {
    name: "RentalRights",
    url: "https://www.rentalrights.ca",
    blurb:
      "Tenancy rights and tools for BC and Ontario renters and landlords.",
  },
  {
    name: "StrataRights",
    url: "https://www.stratarights.ca",
    blurb: "Strata and condo tools for BC and Ontario owners and councils.",
  },
  {
    name: "TravelRights",
    url: "https://www.travelrights.ca",
    blurb: "Travel problems solved, from flight compensation to lost passports.",
  },
  {
    name: "Eatsicle",
    url: "https://www.eatsicle.com",
    blurb: "The dish everyone's actually there for in Vancouver.",
  },
];

export function Footer() {
  return (
    <footer className="mt-16 bg-navy">
      <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
        <div className="border-b border-white/15 pb-8">
          <p className="text-xs font-semibold uppercase tracking-wider text-white/60">
            More from Caamo Labs
          </p>
          <ul className="mt-4 grid gap-4 sm:grid-cols-2">
            {SIBLINGS.map((s) => (
              <li key={s.name}>
                <a
                  className="font-semibold text-white underline underline-offset-2 hover:text-white/80"
                  href={s.url}
                  target="_blank"
                  rel="noreferrer"
                >
                  {s.name}
                </a>
                <span className="block text-sm text-white/70">{s.blurb}</span>
              </li>
            ))}
          </ul>
        </div>
        <nav
          aria-label="Site"
          className="flex flex-wrap gap-x-5 gap-y-2 pt-6 text-sm font-semibold text-white/85"
        >
          <Link href="/blog" className="hover:text-white">
            Blog
          </Link>
          <Link href="/videos" className="hover:text-white">
            Videos
          </Link>
          <Link href="/about-geddit" className="hover:text-white">
            About Geddit
          </Link>
          <Link href="/terms-of-use" className="hover:text-white">
            Terms of Use
          </Link>
          <Link href="/disclaimer" className="hover:text-white">
            Disclaimer
          </Link>
        </nav>
        <p className="mt-6 text-sm text-white/70">
          Geddit provides general information and practical tools. It does not
          provide legal, financial or other professional advice.
        </p>
        <p className="mt-3 text-sm text-white/70">Geddit is a Caamo Labs project.</p>
        <p className="mt-1 text-sm text-white/70">© 2026 geddit.ca</p>
      </div>
    </footer>
  );
}
