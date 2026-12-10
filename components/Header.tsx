import Link from "next/link";

export const APP_URL = "https://app.geddit.ca";

const NAV = [
  { href: "/home-property", label: "Home & Property" },
  { href: "/auto", label: "Auto" },
  { href: "/consumer", label: "Consumer" },
  { href: "/work", label: "Work" },
  { href: "/renting", label: "Renting" },
  { href: "/blog", label: "Blog" },
  { href: "/videos", label: "Videos" },
  { href: "/about-geddit", label: "About" },
];

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-cream/95 backdrop-blur">
      <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6">
        <Link href="/" aria-label="Geddit — home" className="shrink-0">
          <img
            src="/geddit-logo.svg"
            alt="Geddit"
            width={126}
            height={36}
            className="h-9 w-auto"
          />
        </Link>
        <nav aria-label="Sections" className="flex flex-wrap items-center gap-1">
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-full px-3 py-2 text-sm font-semibold text-ink/80 hover:bg-terra-soft hover:text-terra-dark"
            >
              {item.label}
            </Link>
          ))}
          <a
            href={APP_URL}
            className="ml-1 rounded-full border-2 border-terra px-4 py-2 text-sm font-semibold uppercase tracking-wide text-terra hover:bg-terra hover:text-white"
          >
            Start My Problem
          </a>
        </nav>
      </div>
    </header>
  );
}
