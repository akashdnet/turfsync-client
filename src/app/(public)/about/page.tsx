import Link from "next/link";
import {
  ArrowRight,
  Building2,
  MapPin,
  ShieldCheck,
  Target,
  Trophy,
  Users,
  Wallet,
} from "lucide-react";
import { Navbar } from "@/components/shared/Navbar";
import { Footer } from "@/components/shared/Footer";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";

const PILLARS = [
  {
    icon: ShieldCheck,
    title: "Zero Double Bookings",
    description:
      "Every hourly slot is checked and locked live so your team arrives knowing the pitch is truly yours.",
  },
  {
    icon: Wallet,
    title: "Clear BDT Pricing",
    description:
      "Upfront hourly rates in Bangladeshi Taka (৳) with clean confirmation receipts for splitting match fees.",
  },
  {
    icon: Building2,
    title: "Owner-First Tools",
    description:
      "Simple venue editing, incoming booking approvals, and per-turf revenue charts built for busy hosts.",
  },
  {
    icon: Target,
    title: "Made for Local Play",
    description:
      "From evening 7-a-side football in Banani to indoor badminton in Sylhet, everything fits how we play.",
  },
] as const;

const AUDIENCES = [
  {
    icon: Users,
    title: "Players & Squads",
    points: [
      "Filter by sport, area, and hourly rate",
      "Check 17 daily time slots live",
      "Track upcoming games & receipts",
    ],
  },
  {
    icon: Building2,
    title: "Turf Owners",
    points: [
      "Publish and update venues in minutes",
      "Approve paid reservations effortlessly",
      "Monitor revenue across every pitch",
    ],
  },
  {
    icon: Trophy,
    title: "Local Organizers",
    points: [
      "Compare venues across Dhaka & Sylhet",
      "Lock consecutive peak-hour slots",
      "Keep match confirmations in one place",
    ],
  },
] as const;

const CITIES = [
  "Banani",
  "Dhanmondi",
  "Gulshan",
  "Uttara",
  "Zindabazar",
  "Ambarkhana",
] as const;

export default function AboutPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />

      <main className="flex-1">
        {/* Hero */}
        <section className="relative overflow-hidden bg-zinc-950 text-white">
          <div
            className="pointer-events-none absolute inset-0 opacity-15"
            aria-hidden="true"
            style={{
              backgroundImage:
                "linear-gradient(to right, #a3e635 1px, transparent 1px), linear-gradient(to bottom, #a3e635 1px, transparent 1px)",
              backgroundSize: "48px 48px",
            }}
          />
          <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
            <div className="max-w-3xl space-y-5">
              <Badge
                variant="slate"
                className="border-lime-400/40 bg-lime-400/15 text-lime-300"
              >
                About TurfSync
              </Badge>
              <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl">
                Built for Bangladesh&apos;s growing{" "}
                <span className="text-lime-400">turf culture</span>.
              </h1>
              <p className="max-w-2xl text-base leading-relaxed text-stone-300 sm:text-lg">
                We started TurfSync to replace endless phone calls and manual
                booking notebooks with one crisp, dependable way to find, book,
                and manage sports venues across cities.
              </p>
            </div>
          </div>
        </section>

        {/* Mission & Story */}
        <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-7">
              <h2 className="text-2xl font-bold tracking-tight text-zinc-950 sm:text-3xl">
                Less time scheduling, more time on the pitch.
              </h2>
              <p className="text-base leading-relaxed text-zinc-600">
                Every week, thousands of friends, office teams, and amateur
                clubs across Bangladesh try to coordinate a game — only to
                discover their preferred slot is already taken or pricing is
                unclear.
              </p>
              <p className="text-base leading-relaxed text-zinc-600">
                TurfSync brings live hourly availability, transparent BDT
                pricing, online checkout, and clean owner management tools into
                one platform so both players and venue hosts can focus on the
                game.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4 lg:col-span-5">
              <div className="rounded-xl border border-stone-200 bg-white p-5 shadow-sm">
                <p className="text-3xl font-extrabold text-lime-700">17</p>
                <p className="mt-1 text-xs font-medium text-zinc-600">
                  Daily hourly slots from 06:00 to 23:00
                </p>
              </div>
              <div className="rounded-xl border border-stone-200 bg-white p-5 shadow-sm">
                <p className="text-3xl font-extrabold text-lime-700">4</p>
                <p className="mt-1 text-xs font-medium text-zinc-600">
                  Sports: Football, Cricket, Badminton &amp; Tennis
                </p>
              </div>
              <div className="rounded-xl border border-stone-200 bg-white p-5 shadow-sm">
                <p className="text-3xl font-extrabold text-lime-700">৳</p>
                <p className="mt-1 text-xs font-medium text-zinc-600">
                  Transparent Bangladeshi Taka pricing upfront
                </p>
              </div>
              <div className="rounded-xl border border-stone-200 bg-white p-5 shadow-sm">
                <p className="text-3xl font-extrabold text-lime-700">3</p>
                <p className="mt-1 text-xs font-medium text-zinc-600">
                  Tailored dashboards for Players, Owners &amp; Admins
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Core Pillars */}
        <section className="border-y border-stone-200 bg-white">
          <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
            <div className="mx-auto mb-10 max-w-xl space-y-2 text-center">
              <h2 className="text-2xl font-bold tracking-tight text-zinc-950 sm:text-3xl">
                What Drives TurfSync
              </h2>
              <p className="text-sm text-zinc-600 sm:text-base">
                Simple, practical principles behind every booking flow.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {PILLARS.map((pillar) => {
                const Icon = pillar.icon;
                return (
                  <div
                    key={pillar.title}
                    className="rounded-xl border border-stone-200 bg-stone-50/70 p-6"
                  >
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-lime-400 text-zinc-950">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <h3 className="mt-4 text-base font-semibold text-zinc-950">
                      {pillar.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-zinc-600">
                      {pillar.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Who It's For */}
        <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="mx-auto mb-10 max-w-xl space-y-2 text-center">
            <h2 className="text-2xl font-bold tracking-tight text-zinc-950 sm:text-3xl">
              Who Uses TurfSync
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {AUDIENCES.map((group) => {
              const Icon = group.icon;
              return (
                <div
                  key={group.title}
                  className="rounded-xl border border-stone-200 bg-white p-6 shadow-sm"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-lime-50 text-lime-700">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="mt-4 text-lg font-semibold text-zinc-950">
                    {group.title}
                  </h3>
                  <ul className="mt-3 space-y-2 text-sm text-zinc-600">
                    {group.points.map((point) => (
                      <li key={point} className="flex items-start gap-2">
                        <span
                          className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-lime-500"
                          aria-hidden="true"
                        />
                        {point}
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </section>

        {/* Coverage + CTA */}
        <section className="border-t border-stone-200 bg-zinc-950 text-white">
          <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
            <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
              <div className="max-w-xl space-y-4">
                <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
                  Growing Across Dhaka &amp; Sylhet
                </h2>
                <p className="text-sm text-stone-300 sm:text-base">
                  Explore active neighborhoods today — or contact us to bring
                  your venue onto TurfSync.
                </p>
                <div className="flex flex-wrap gap-2 pt-1">
                  {CITIES.map((city) => (
                    <Link
                      key={city}
                      href={`/turfs?location=${encodeURIComponent(city)}`}
                      className="inline-flex items-center gap-1.5 rounded-full border border-zinc-700 bg-zinc-900 px-3 py-1.5 text-xs font-medium text-stone-200 transition-colors hover:border-lime-400 hover:text-lime-300"
                    >
                      <MapPin className="h-3 w-3 text-lime-400" aria-hidden="true" />
                      {city}
                    </Link>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap gap-3">
                <Link href="/turfs">
                  <Button
                    size="lg"
                    rightIcon={<ArrowRight className="h-4 w-4" />}
                  >
                    Browse Turfs
                  </Button>
                </Link>
                <Link href="/contact">
                  <Button
                    variant="outline"
                    size="lg"
                    className="border-zinc-600 bg-zinc-900 text-white hover:bg-zinc-700 hover:text-white"
                  >
                    Contact Team
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
