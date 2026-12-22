import Link from "next/link";
import { ArrowRight, CalendarCheck, ShieldCheck, Zap } from "lucide-react";
import { Navbar } from "@/components/shared/Navbar";
import { Footer } from "@/components/shared/Footer";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";

const HIGHLIGHTS = [
  {
    icon: Zap,
    title: "Instant Slot Booking",
    description:
      "Check open hours for your favorite turf and lock in your match time before anyone else.",
  },
  {
    icon: CalendarCheck,
    title: "Clear Hourly Pricing",
    description:
      "See exact rates in Bangladeshi Taka (৳) upfront, with booking history and receipts in one place.",
  },
  {
    icon: ShieldCheck,
    title: "Built for Turf Owners",
    description:
      "List your venues, approve incoming bookings, and keep track of daily earnings effortlessly.",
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
                Find football, cricket, badminton, and tennis turfs near you,
                pick an open hour, and confirm your match with transparent BDT
                pricing.
              </p>

              <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:items-center">
                <Link href="/signup">
                  <Button
                    size="lg"
                    className="w-full sm:w-auto"
                    rightIcon={<ArrowRight className="h-4 w-4" />}
                  >
                    Get Started
                  </Button>
                </Link>
                <Link href="/login">
                  <Button
                    variant="outline"
                    size="lg"
                    className="w-full border-slate-600 bg-slate-800/80 text-white hover:bg-slate-700 hover:text-white sm:w-auto"
                  >
                    Sign in to Account
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {HIGHLIGHTS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-50 text-emerald-600">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h2 className="mt-4 text-base font-semibold text-slate-900">
                    {item.title}
                  </h2>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
