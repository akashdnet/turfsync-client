import Link from "next/link";
import {
  ArrowRight,
  Building2,
  CalendarCheck,
  CalendarSearch,
  CheckCircle2,
  Clock,
  CreditCard,
  LayoutDashboard,
  MapPin,
  Quote,
  ShieldCheck,
  Smartphone,
  Star,
  Trophy,
  Wallet,
  Zap,
} from "lucide-react";
import type { SportType } from "@/types";
import { Navbar } from "@/components/shared/Navbar";
import { Footer } from "@/components/shared/Footer";
import { FaqSection, type FaqItem } from "@/components/shared/FaqSection";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { FeaturedTurfsSection } from "@/components/turfs/FeaturedTurfsSection";

const SPORT_CHIPS: ReadonlyArray<{ type: SportType; label: string }> = [
  { type: "FOOTBALL", label: "Football" },
  { type: "CRICKET", label: "Cricket" },
  { type: "BADMINTON", label: "Badminton" },
  { type: "TENNIS", label: "Tennis" },
];

const HERO_STATS = [
  { label: "Verified Venues", value: "9+" },
  { label: "Daily Time Slots", value: "17" },
  { label: "Sports Covered", value: "4" },
  { label: "Currency", value: "BDT ৳" },
] as const;

const SPORT_CATEGORIES: ReadonlyArray<{
  type: SportType;
  label: string;
  tagline: string;
  rateHint: string;
  accent: string;
}> = [
  {
    type: "FOOTBALL",
    label: "Football",
    tagline: "5-a-side, 6-a-side, and 7-a-side synthetic pitches with floodlights.",
    rateHint: "From ৳2,800/hr",
    accent: "bg-emerald-600 text-white",
  },
  {
    type: "CRICKET",
    label: "Cricket",
    tagline: "Netted indoor box cricket arenas with shock-absorbent turf mats.",
    rateHint: "From ৳2,400/hr",
    accent: "bg-blue-600 text-white",
  },
  {
    type: "BADMINTON",
    label: "Badminton",
    tagline: "BWF-standard synthetic and wooden indoor courts with glare-free lights.",
    rateHint: "From ৳1,200/hr",
    accent: "bg-teal-600 text-white",
  },
  {
    type: "TENNIS",
    label: "Tennis",
    tagline: "Championship hard-court surfaces ready for singles and doubles play.",
    rateHint: "From ৳4,500/hr",
    accent: "bg-amber-600 text-white",
  },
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

const WHY_FEATURES = [
  {
    icon: Zap,
    title: "Live Slot Locking",
    description:
      "Every hour updates in real time so two teams can never accidentally book the same pitch.",
  },
  {
    icon: Wallet,
    title: "Transparent BDT Rates",
    description:
      "See the exact hourly fee upfront in Bangladeshi Taka (৳) with no hidden booking surprises.",
  },
  {
    icon: ShieldCheck,
    title: "Verified Stripe Checkout",
    description:
      "Pay safely online and receive instant digital confirmation as soon as checkout completes.",
  },
  {
    icon: LayoutDashboard,
    title: "Owner & Player Dashboards",
    description:
      "Players track matches and receipts while owners approve requests and monitor earnings.",
  },
  {
    icon: Smartphone,
    title: "Built for Mobile First",
    description:
      "Reserve an evening match right from your phone in under a minute from anywhere in the city.",
  },
  {
    icon: CalendarCheck,
    title: "Easy History & Status",
    description:
      "Check pending, paid, approved, and completed games anytime from your personal dashboard.",
  },
] as const;

const POPULAR_LOCATIONS = [
  { area: "Banani", city: "Dhaka", label: "Floodlit 7-a-side football hubs" },
  { area: "Dhanmondi", city: "Dhaka", label: "Central 5 & 6-a-side grounds" },
  { area: "Gulshan", city: "Dhaka", label: "Indoor cricket cages & lounges" },
  { area: "Uttara", city: "Dhaka", label: "Air-conditioned badminton courts" },
  { area: "Zindabazar", city: "Sylhet", label: "Pro hard-court tennis venues" },
  { area: "Ambarkhana", city: "Sylhet", label: "Synthetic mat badminton zones" },
] as const;

const TESTIMONIALS = [
  {
    quote:
      "We used to call three different grounds every Friday night. Now our whole squad picks a Banani slot in two minutes and splits the receipt.",
    name: "Mahmudul Hasan",
    role: "Captain, Friday Night FC · Dhaka",
  },
  {
    quote:
      "Managing incoming bookings used to happen over scattered messages. TurfSync lets me approve paid slots and see monthly revenue per turf clearly.",
    name: "Rafiqul Islam",
    role: "Turf Owner · Banani & Gulshan",
  },
  {
    quote:
      "Checking exact open hours before leaving home is a game-changer for indoor badminton. Zero waiting and clear BDT pricing.",
    name: "Farhana Rahman",
    role: "Regular Player · Sylhet",
  },
] as const;

const HOME_FAQS: readonly FaqItem[] = [
  {
    question: "How do I book a turf slot on TurfSync?",
    answer:
      "Pick a venue from Browse Turfs, choose your match date, select any open hourly slot between 06:00 and 23:00, and complete checkout online to lock in your time immediately.",
  },
  {
    question: "Can two players accidentally book the same hour?",
    answer:
      "No. Once a slot is reserved and paid, it is locked on the schedule in real time and disabled for everyone else.",
  },
  {
    question: "What currency are all turf prices listed in?",
    answer:
      "All hourly rates and booking receipts are displayed in Bangladeshi Taka (BDT ৳) with secure Stripe checkout.",
  },
  {
    question: "How can I list my own sports venue?",
    answer:
      "Create a Turf Owner account from the Sign Up page, then add your venue details, location, photos, and hourly BDT rate from your Owner Dashboard.",
  },
];

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />

      <main className="flex-1">
        {/* 1. Hero Section */}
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
          <div
            className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-emerald-500/20 blur-3xl"
            aria-hidden="true"
          />
          <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 py-16 sm:px-6 sm:py-24 lg:grid-cols-12 lg:px-8">
            <div className="space-y-6 lg:col-span-7">
              <Badge
                variant="slate"
                className="border-emerald-500/40 bg-emerald-500/15 text-emerald-300"
              >
                Turf Booking Across Bangladesh
              </Badge>

              <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl">
                Book your next game on{" "}
                <span className="text-emerald-400">prime turf</span>{" "}
                in seconds.
              </h1>

              <p className="max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg">
                Find football, cricket, badminton, and tennis venues near you,
                check open hourly slots live, and confirm your match with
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

              <div className="flex flex-wrap items-center gap-2 pt-2">
                <span className="mr-1 text-xs font-medium uppercase tracking-wider text-slate-400">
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

            <div className="lg:col-span-5">
              <div className="rounded-2xl border border-slate-700/80 bg-slate-800/80 p-6 shadow-2xl backdrop-blur-xs">
                <div className="flex items-center justify-between border-b border-slate-700 pb-4">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-emerald-400">
                      Live Schedule Window
                    </p>
                    <p className="mt-0.5 text-lg font-bold text-white">
                      Today · 06:00 – 23:00
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/40 bg-emerald-500/15 px-2.5 py-1 text-xs font-semibold text-emerald-300">
                    <span
                      className="h-2 w-2 rounded-full bg-emerald-400"
                      aria-hidden="true"
                    />
                    Live
                  </span>
                </div>

                <div className="mt-5 grid grid-cols-2 gap-3 text-sm">
                  <div className="rounded-xl border border-emerald-500/40 bg-emerald-500/15 p-3">
                    <p className="text-xs text-emerald-200">Evening Peak</p>
                    <p className="mt-1 font-bold text-white">18:00-19:00</p>
                    <p className="mt-0.5 text-xs text-emerald-300">Open to book</p>
                  </div>
                  <div className="rounded-xl border border-slate-700 bg-slate-900/70 p-3">
                    <p className="text-xs text-slate-400">Night Floodlight</p>
                    <p className="mt-1 font-bold text-white">20:00-21:00</p>
                    <p className="mt-0.5 text-xs text-slate-300">Instant lock</p>
                  </div>
                </div>

                <ul className="mt-5 space-y-2.5 border-t border-slate-700 pt-4 text-xs text-slate-300">
                  <li className="flex items-center gap-2">
                    <CheckCircle2
                      className="h-4 w-4 shrink-0 text-emerald-400"
                      aria-hidden="true"
                    />
                    Real-time availability with double-booking prevention
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2
                      className="h-4 w-4 shrink-0 text-emerald-400"
                      aria-hidden="true"
                    />
                    Verified online checkout &amp; instant BDT receipts
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2
                      className="h-4 w-4 shrink-0 text-emerald-400"
                      aria-hidden="true"
                    />
                    Dedicated dashboards for Players and Turf Owners
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* 2. Platform Stats Strip */}
        <section className="border-b border-slate-200 bg-white">
          <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 gap-6 lg:grid-cols-4">
              {HERO_STATS.map((stat) => (
                <div
                  key={stat.label}
                  className="text-center lg:border-r lg:border-slate-200 lg:last:border-r-0"
                >
                  <p className="text-2xl font-extrabold tracking-tight text-emerald-600 sm:text-3xl">
                    {stat.value}
                  </p>
                  <p className="mt-1 text-xs font-medium uppercase tracking-wider text-slate-500">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 3. Browse by Sport */}
        <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="mb-8 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div className="space-y-1">
              <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                Browse by Sport
              </h2>
              <p className="text-sm text-slate-600 sm:text-base">
                Jump straight into venues tailored for the game you love.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {SPORT_CATEGORIES.map((sport) => (
              <Link
                key={sport.type}
                href={`/turfs?sportType=${sport.type}`}
                className="group flex flex-col rounded-xl border border-slate-200 bg-white p-6 shadow-sm transition-all hover:-translate-y-0.5 hover:border-emerald-300 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600"
              >
                <div className="flex items-center justify-between gap-3">
                  <span
                    className={`inline-flex rounded-lg px-3 py-1 text-xs font-bold uppercase tracking-wider ${sport.accent}`}
                  >
                    {sport.label}
                  </span>
                  <ArrowRight
                    className="h-4 w-4 text-slate-400 transition-transform group-hover:translate-x-1 group-hover:text-emerald-600"
                    aria-hidden="true"
                  />
                </div>
                <p className="mt-4 flex-1 text-sm leading-relaxed text-slate-600">
                  {sport.tagline}
                </p>
                <p className="mt-4 border-t border-slate-100 pt-3 text-xs font-semibold text-emerald-700">
                  {sport.rateHint}
                </p>
              </Link>
            ))}
          </div>
        </section>

        {/* 4. Featured Turfs */}
        <section className="border-y border-slate-200 bg-white">
          <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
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
          </div>
        </section>

        {/* 5. How It Works */}
        <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="mx-auto mb-10 max-w-xl space-y-2 text-center">
            <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              How It Works
            </h2>
            <p className="text-sm text-slate-600 sm:text-base">
              Go from picking a venue to stepping onto the pitch in three quick
              steps.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {HOW_IT_WORKS_STEPS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.step}
                  className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-emerald-600 text-white shadow-sm">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <span className="text-3xl font-extrabold tracking-tight text-slate-200">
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
        </section>

        {/* 6. Why Choose TurfSync */}
        <section className="border-y border-slate-200 bg-slate-900 text-white">
          <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
            <div className="mx-auto mb-12 max-w-2xl space-y-2 text-center">
              <Badge
                variant="slate"
                className="border-emerald-500/40 bg-emerald-500/15 text-emerald-300"
              >
                Why TurfSync
              </Badge>
              <h2 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
                Everything Players &amp; Venue Owners Need
              </h2>
              <p className="text-sm text-slate-300 sm:text-base">
                Designed around how teams actually schedule weekly games and how
                turf hosts run busy courts.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {WHY_FEATURES.map((feature) => {
                const Icon = feature.icon;
                return (
                  <div
                    key={feature.title}
                    className="rounded-xl border border-slate-800 bg-slate-800/60 p-6 transition-colors hover:border-emerald-500/50"
                  >
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-500/15 text-emerald-400">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <h3 className="mt-4 text-base font-semibold text-white">
                      {feature.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-slate-300">
                      {feature.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* 7. Popular Locations */}
        <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div className="space-y-1">
              <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                Popular Areas
              </h2>
              <p className="text-sm text-slate-600 sm:text-base">
                Explore active sports hubs across Dhaka and Sylhet.
              </p>
            </div>
            <Link href="/turfs" className="shrink-0">
              <Button
                variant="ghost"
                size="sm"
                rightIcon={<ArrowRight className="h-4 w-4" />}
              >
                See all areas
              </Button>
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {POPULAR_LOCATIONS.map((loc) => (
              <Link
                key={`${loc.area}-${loc.city}`}
                href={`/turfs?location=${encodeURIComponent(loc.area)}`}
                className="group flex items-center justify-between gap-4 rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition-all hover:border-emerald-300 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600"
              >
                <div className="flex items-start gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-emerald-50 text-emerald-600">
                    <MapPin className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-slate-900 group-hover:text-emerald-700">
                      {loc.area}, {loc.city}
                    </h3>
                    <p className="mt-0.5 text-xs text-slate-500">{loc.label}</p>
                  </div>
                </div>
                <ArrowRight
                  className="h-4 w-4 shrink-0 text-slate-400 transition-transform group-hover:translate-x-1 group-hover:text-emerald-600"
                  aria-hidden="true"
                />
              </Link>
            ))}
          </div>
        </section>

        {/* 8. Testimonials */}
        <section className="border-y border-slate-200 bg-white">
          <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
            <div className="mx-auto mb-10 max-w-xl space-y-2 text-center">
              <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                Trusted by Players &amp; Hosts
              </h2>
              <p className="text-sm text-slate-600 sm:text-base">
                Real feedback from squads and turf owners booking every week.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
              {TESTIMONIALS.map((item) => (
                <figure
                  key={item.name}
                  className="flex flex-col justify-between rounded-xl border border-slate-200 bg-slate-50/70 p-6"
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <Quote
                        className="h-6 w-6 text-emerald-500"
                        aria-hidden="true"
                      />
                      <div className="flex items-center gap-0.5 text-amber-500" aria-label="5 out of 5 stars">
                        {Array.from({ length: 5 }).map((_, idx) => (
                          <Star
                            key={idx}
                            className="h-3.5 w-3.5 fill-current"
                            aria-hidden="true"
                          />
                        ))}
                      </div>
                    </div>
                    <blockquote className="text-sm leading-relaxed text-slate-700">
                      &ldquo;{item.quote}&rdquo;
                    </blockquote>
                  </div>

                  <figcaption className="mt-6 border-t border-slate-200 pt-4">
                    <p className="text-sm font-semibold text-slate-900">
                      {item.name}
                    </p>
                    <p className="mt-0.5 text-xs text-slate-500">{item.role}</p>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        {/* 9. FAQ Section */}
        <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <FaqSection items={HOME_FAQS} />
        </section>

        {/* 10. Dual CTA Banner */}
        <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            <div className="relative overflow-hidden rounded-2xl bg-emerald-600 p-8 text-white shadow-sm sm:p-10">
              <div className="relative space-y-4">
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-lg bg-white/15">
                  <Clock className="h-5 w-5" aria-hidden="true" />
                </div>
                <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
                  Ready for Kickoff?
                </h2>
                <p className="max-w-md text-sm leading-relaxed text-emerald-50">
                  Browse live availability across Dhaka and Sylhet and lock in
                  your next evening or weekend slot in seconds.
                </p>
                <div className="pt-1">
                  <Link href="/turfs">
                    <Button
                      variant="secondary"
                      size="lg"
                      rightIcon={<ArrowRight className="h-4 w-4" />}
                    >
                      Browse Turfs
                    </Button>
                  </Link>
                </div>
              </div>
            </div>

            <div className="relative overflow-hidden rounded-2xl bg-slate-900 p-8 text-white shadow-sm sm:p-10">
              <div className="relative space-y-4">
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-lg bg-emerald-500/15 text-emerald-400">
                  <Building2 className="h-5 w-5" aria-hidden="true" />
                </div>
                <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
                  Own a Sports Turf?
                </h2>
                <p className="max-w-md text-sm leading-relaxed text-slate-300">
                  Put your pitch online, manage hourly bookings cleanly, and
                  track BDT revenue from one owner dashboard.
                </p>
                <div className="flex flex-wrap gap-3 pt-1">
                  <Link href="/signup">
                    <Button size="lg">Register as Owner</Button>
                  </Link>
                  <Link href="/contact">
                    <Button
                      variant="outline"
                      size="lg"
                      className="border-slate-600 bg-slate-800 text-white hover:bg-slate-700 hover:text-white"
                    >
                      Contact Us
                    </Button>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
