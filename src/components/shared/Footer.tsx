import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";

const POPULAR_AREAS = [
  "Banani, Dhaka",
  "Dhanmondi, Dhaka",
  "Gulshan, Dhaka",
  "Uttara, Dhaka",
  "Zindabazar, Sylhet",
] as const;

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-zinc-900 bg-zinc-950 text-stone-300">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-4">
            <Link href="/" className="inline-flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-lime-400 text-zinc-950 shadow-sm">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-5 w-5"
                  aria-hidden="true"
                >
                  <rect x="3" y="5" width="18" height="14" rx="2" />
                  <line x1="12" y1="5" x2="12" y2="19" />
                  <circle cx="12" cy="12" r="2.5" />
                </svg>
              </span>
              <span className="text-lg font-bold tracking-tight text-white">
                Turf<span className="text-lime-400">Sync</span>
              </span>
            </Link>
            <p className="max-w-xs text-sm leading-relaxed text-zinc-400">
              Instant sports turf discovery, real-time hourly slot booking, and
              secure BDT checkout across Bangladesh.
            </p>
            <div className="inline-flex items-center gap-2 rounded-lg border border-zinc-700 bg-zinc-900 px-3 py-1.5 text-xs font-medium text-lime-300">
              <span
                className="h-2 w-2 rounded-full bg-lime-400"
                aria-hidden="true"
              />
              All rates in BDT (৳)
            </div>
          </div>

          <div className="space-y-3">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white">
              Explore
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link
                  href="/"
                  className="text-zinc-400 transition-colors hover:text-lime-400"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  href="/turfs"
                  className="text-zinc-400 transition-colors hover:text-lime-400"
                >
                  Browse Turfs
                </Link>
              </li>
              <li>
                <Link
                  href="/about"
                  className="text-zinc-400 transition-colors hover:text-lime-400"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="text-zinc-400 transition-colors hover:text-lime-400"
                >
                  Contact Support
                </Link>
              </li>
              <li>
                <Link
                  href="/privacy"
                  className="text-zinc-400 transition-colors hover:text-lime-400"
                >
                  Privacy Policy
                </Link>
              </li>
            </ul>
          </div>

          <div className="space-y-3">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white">
              Popular Areas
            </h3>
            <ul className="space-y-2.5 text-sm">
              {POPULAR_AREAS.map((area) => (
                <li key={area}>
                  <Link
                    href={`/turfs?location=${encodeURIComponent(area.split(",")[0] ?? area)}`}
                    className="inline-flex items-center gap-1.5 text-zinc-400 transition-colors hover:text-lime-400"
                  >
                    <MapPin className="h-3.5 w-3.5 text-lime-400/80" aria-hidden="true" />
                    {area}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-3">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white">
              Support &amp; Accounts
            </h3>
            <ul className="space-y-2.5 text-sm text-zinc-400">
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4 shrink-0 text-lime-400" aria-hidden="true" />
                <a
                  href="mailto:support@turfsync.bd"
                  className="transition-colors hover:text-lime-400"
                >
                  support@turfsync.bd
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4 shrink-0 text-lime-400" aria-hidden="true" />
                <a
                  href="tel:+8801700000000"
                  className="transition-colors hover:text-lime-400"
                >
                  +880 1700-000000
                </a>
              </li>
            </ul>
            <div className="flex flex-wrap gap-2 pt-2">
              <Link
                href="/login"
                className="rounded-lg border border-zinc-700 bg-zinc-900 px-3 py-1.5 text-xs font-medium text-stone-200 transition-colors hover:border-lime-400 hover:text-lime-300"
              >
                Log in
              </Link>
              <Link
                href="/signup"
                className="rounded-lg bg-lime-400 px-3 py-1.5 text-xs font-semibold text-zinc-950 transition-colors hover:bg-lime-300"
              >
                Create Account
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-zinc-900 pt-6 text-xs text-zinc-500 sm:flex-row">
          <p>&copy; {year} TurfSync. All rights reserved.</p>
          <p>
            Football · Cricket · Badminton · Tennis across Bangladesh
          </p>
        </div>
      </div>
    </footer>
  );
}
