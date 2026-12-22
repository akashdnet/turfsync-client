import Link from "next/link";
import {
  ArrowRight,
  CalendarSearch,
  CreditCard,
  Trophy,
} from "lucide-react";
import type { SportType } from "@/types";
import { Navbar } from "@/components/shared/Navbar";
import { Footer } from "@/components/shared/Footer";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { FeaturedTurfsSection } from "@/components/turfs/FeaturedTurfsSection";

const SPORT_CHIPS: ReadonlyArray<{ type: SportType; label: string }> = [
  { type: "FOOTBALL", label: "Football" },
  { type: "CRICKET", label: "Cricket" },
  { type: "BADMINTON", label: "Badminton" },
  { type: "TENNIS", label: "Tennis" },
];

const HOW_IT_WORKS_STEPS = [
  {
    step: "01",
    icon: CalendarSearch,
    title: "Browse & Pick a Slot",
    description:
      "Search turfs by area or sport, compare hourly BDT rates, and choose an open time on your preferred date.",
  },
  {
    step: "02",
    icon: CreditCard,
    title: "Pay Securely Online",
    description:
      "Complete checkout through Stripe to lock in your chosen hour immediately so nobody else can claim it.",
  },
  {
    step: "03",
    icon: Trophy,
    title: "Play on Time",
    description:
      "Show your booking confirmation at the venue, step onto the pitch, and enjoy your match hassle-free.",
  },
] as const;

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />

      <main className="flex-1">
        <section className="relative overflow-hidden bg-slate-900 text-white">
          <div
            className="pointer-events-none absolute inset-0 opacity-15"
            aria-hidden="true"
            style={{
              backgroundImage:
                "linear-gradient(to right, #10b981 1px, transparent 1px), linear-gradient(to bottom, #10b981 1px, transparent 1px)",
              backgroundSize: "48px 48px",
            }}
          />
          <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-24 lg:px-8">
            <div className="max-w-2xl space-y-6">
              <Badge
                variant="slate"
                className="border-emerald-500/40 bg-emerald-500/15 text-emerald-300"
              >
                Turf Booking Across Bangladesh
              </Badge>

              <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
                Book your next game on{" "}
                <span className="text-emerald-400">prime turf</span> in seconds.
              </h1>

              <p className="text-base leading-relaxed text-slate-300 sm:text-lg">
                Find football, cricket, badminton, and tennis venues near you,
                check open hourly slots live, and confirm your booking with
                transparent BDT pricing.
              </p>

              <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center">
                <Link href="/turfs">
                  <Button
                    size="lg"
                    className="w-full sm:w-auto"
                    rightIcon={<ArrowRight className="h-4 w-4" />}
                  >
                    Browse Turfs
                  </Button>
                </Link>
                <Link href="/signup">
                  <Button
                    variant="outline"
                    size="lg"
                    className="w-full border-slate-600 bg-slate-800/80 text-white hover:bg-slate-700 hover:text-white sm:w-auto"
                  >
                    List Your Venue
                  </Button>
                </Link>
              </div>

              <div className="flex flex-wrap items-center gap-2 pt-3">
                <span className="text-xs font-medium uppercase tracking-wider text-slate-400 mr-1">
                  Quick filter:
                </span>
                {SPORT_CHIPS.map((chip) => (
                  <Link
                    key={chip.type}
                    href={`/turfs?sportType=${chip.type}`}
                    className="rounded-full border border-slate-700 bg-slate-800/90 px-3.5 py-1.5 text-xs font-medium text-slate-200 transition-colors hover:border-emerald-500 hover:bg-emerald-600/20 hover:text-emerald-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500"
                  >
                    {chip.label}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div className="space-y-1">
              <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                Featured Turfs
              </h2>
              <p className="text-sm text-slate-600 sm:text-base">
                Popular venues ready to book today with instant BDT pricing.
              </p>
            </div>
            <Link href="/turfs" className="shrink-0">
              <Button
                variant="outline"
                size="sm"
                rightIcon={<ArrowRight className="h-4 w-4" />}
              >
                View All Turfs
              </Button>
            </Link>
          </div>

          <FeaturedTurfsSection />
        </section>

        <section className="border-t border-slate-200 bg-white">
          <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
            <div className="mx-auto mb-10 max-w-xl text-center space-y-2">
              <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                How It Works
              </h2>
              <p className="text-sm text-slate-600 sm:text-base">
                Go from picking a venue to stepping onto the pitch in three
                quick steps.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
              {HOW_IT_WORKS_STEPS.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.step}
                    className="rounded-xl border border-slate-200 bg-slate-50/70 p-6"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-emerald-600 text-white shadow-sm">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <span className="text-2xl font-extrabold tracking-tight text-slate-300">
                        {item.step}
                      </span>
                    </div>
                    <h3 className="mt-5 text-base font-semibold text-slate-900">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">
                      {item.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
