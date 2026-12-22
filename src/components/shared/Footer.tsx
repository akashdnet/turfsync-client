import Link from "next/link";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-slate-800 bg-slate-900 text-slate-300">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          <div className="space-y-3">
            <Link href="/" className="inline-flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-600 text-white">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-4 w-4"
                  aria-hidden="true"
                >
                  <rect x="3" y="5" width="18" height="14" rx="2" />
                  <line x1="12" y1="5" x2="12" y2="19" />
                  <circle cx="12" cy="12" r="2.5" />
                </svg>
              </span>
              <span className="text-lg font-bold tracking-tight text-white">
                Turf<span className="text-emerald-400">Sync</span>
              </span>
            </Link>
            <p className="max-w-xs text-sm leading-relaxed text-slate-400">
              Instant sports turf discovery, real-time hourly slot booking, and
              secure BDT checkout across Bangladesh.
            </p>
          </div>

          <div className="space-y-3">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white">
              Platform
            </h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link
                  href="/"
                  className="text-slate-400 transition-colors hover:text-emerald-400"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  href="/turfs"
                  className="text-slate-400 transition-colors hover:text-emerald-400"
                >
                  Browse Turfs
                </Link>
              </li>
              <li>
                <Link
                  href="/login"
                  className="text-slate-400 transition-colors hover:text-emerald-400"
                >
                  Log in
                </Link>
              </li>
              <li>
                <Link
                  href="/signup"
                  className="text-slate-400 transition-colors hover:text-emerald-400"
                >
                  Create Account
                </Link>
              </li>
            </ul>
          </div>

          <div className="space-y-3">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white">
              Payments &amp; Coverage
            </h3>
            <p className="text-sm text-slate-400">
              All rates are listed in Bangladeshi Taka (৳). Pick an open hour,
              confirm your slot, and head straight to the pitch.
            </p>
            <div className="inline-flex items-center gap-2 rounded-lg border border-slate-700 bg-slate-800 px-3 py-1.5 text-xs font-medium text-emerald-300">
              <span className="h-2 w-2 rounded-full bg-emerald-400" aria-hidden="true" />
              Football · Cricket · Badminton · Tennis
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-slate-800 pt-6 text-xs text-slate-500 sm:flex-row">
          <p>&copy; {year} TurfSync. All rights reserved.</p>
          <p>Helping players and turf owners across Bangladesh book and manage games easily.</p>
        </div>
      </div>
    </footer>
  );
}
