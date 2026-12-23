import Link from "next/link";
import {
  ArrowRight,
  BarChart3,
  Building2,
  CalendarCheck,
  CalendarSearch,
  Car,
  CheckCircle2,
  Clock,
  CreditCard,
  Droplets,
  Flame,
  LayoutDashboard,
  Lightbulb,
  MapPin,
  Quote,
  Shield,
  ShieldCheck,
  Smartphone,
  Star,
  Sun,
  Sunset,
  Moon,
  Trophy,
  Users,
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
  { label: "Verified Grounds", value: "9+" },
  { label: "Daily Slots Open", value: "17" },
  { label: "Sports Covered", value: "4" },
  { label: "Transparent Currency", value: "BDT ৳" },
] as const;

const SPORT_CATEGORIES: ReadonlyArray<{
  type: SportType;
  label: string;
  surface: string;
  tagline: string;
  rateHint: string;
  pillClass: string;
}> = [
  {
    type: "FOOTBALL",
    label: "Football",
    surface: "FIFA-grade synthetic pitch",
    tagline: "5-a-side, 6-a-side, and 7-a-side arenas built for high-tempo night games.",
    rateHint: "From ৳2,800/hr",
    pillClass: "bg-lime-400 text-zinc-950",
  },
  {
    type: "CRICKET",
    label: "Cricket",
    surface: "Indoor netted box arena",
    tagline: "Shock-absorbent turf mats with netting, lighting, and team dugouts.",
    rateHint: "From ৳2,400/hr",
    pillClass: "bg-sky-400 text-zinc-950",
  },
  {
    type: "BADMINTON",
    label: "Badminton",
    surface: "BWF mat & wooden courts",
    tagline: "Glare-free indoor lighting with air-conditioned spaces for rallies.",
    rateHint: "From ৳1,200/hr",
    pillClass: "bg-teal-400 text-zinc-950",
  },
  {
    type: "TENNIS",
    label: "Tennis",
    surface: "Championship hard court",
    tagline: "High-grip outdoor courts ready for competitive singles and doubles.",
    rateHint: "From ৳4,500/hr",
    pillClass: "bg-amber-400 text-zinc-950",
  },
];

const TIME_WINDOWS = [
  {
    icon: Sun,
    title: "Morning Kickoff",
    hours: "06:00 – 12:00",
    tag: "Best Value",
    description:
      "Cool air, easy parking, and ideal off-peak sessions for fitness clubs and weekend squads.",
    highlight: false,
  },
  {
    icon: Sunset,
    title: "Afternoon Session",
    hours: "12:00 – 17:00",
    tag: "Flexible",
    description:
      "Quiet mid-day indoor badminton, box cricket nets, and university practice bookings.",
    highlight: false,
  },
  {
    icon: Moon,
    title: "Night Floodlight",
    hours: "17:00 – 23:00",
    tag: "Most Popular",
    description:
      "Full LED stadium lighting for post-office 7-a-side matches and Friday night rivalries.",
    highlight: true,
  },
] as const;

const HOW_IT_WORKS_STEPS = [
  {
    step: "01",
    icon: CalendarSearch,
    title: "Find & Pick Your Slot",
    description:
      "Filter grounds by neighborhood or sport, compare BDT rates, and tap an open hourly slot.",
  },
  {
    step: "02",
    icon: CreditCard,
    title: "Secure Checkout",
    description:
      "Pay safely online via Stripe Checkout to immediately lock your hour against double bookings.",
  },
  {
    step: "03",
    icon: Trophy,
    title: "Step Onto the Pitch",
    description:
      "Show your digital confirmation at arrival, lace up your boots, and play right on time.",
  },
] as const;

const AMENITIES = [
  {
    icon: Lightbulb,
    title: "LED Floodlights",
    detail: "Bright, shadow-free night visibility on peak evening slots.",
  },
  {
    icon: Shield,
    title: "Shock-Absorbent Turf",
    detail: "Well-maintained synthetic grass and cushioned indoor mats.",
  },
  {
    icon: Droplets,
    title: "Changing & Washrooms",
    detail: "Clean locker areas and refreshment zones across top grounds.",
  },
  {
    icon: Users,
    title: "Gallery Seating",
    detail: "Sideline dugouts and spectator benches for teammates and fans.",
  },
  {
    icon: Car,
    title: "Parking Access",
    detail: "Dedicated car and bike parking near venue entrances.",
  },
  {
    icon: Flame,
    title: "Score & Match Ready",
    detail: "Clear court markings, goals, nets, and tournament layouts.",
  },
] as const;

const WHY_FEATURES = [
  {
    icon: Zap,
    title: "Real-Time Slot Locking",
    description:
      "Every hour updates live so two teams can never accidentally reserve the same pitch.",
  },
  {
    icon: Wallet,
    title: "Upfront BDT Pricing",
    description:
      "Know the exact hourly rate in Bangladeshi Taka (৳) before you ever tap Book.",
  },
  {
    icon: ShieldCheck,
    title: "Verified Stripe Payments",
    description:
      "Checkout runs securely through Stripe with instant payment confirmation and receipts.",
  },
  {
    icon: LayoutDashboard,
    title: "Dedicated Dashboards",
    description:
      "Players manage bookings while owners approve games and inspect live revenue charts.",
  },
  {
    icon: Smartphone,
    title: "Built for Phones First",
    description:
      "Book tonight's match from the ride home in under a minute on any screen size.",
  },
  {
    icon: CalendarCheck,
    title: "Clean Booking History",
    description:
      "Track pending, paid, approved, and completed matches effortlessly in one place.",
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
      "We used to call three different grounds every Friday night. Now our whole squad locks a Banani slot in two minutes and shares the receipt.",
    name: "Mahmudul Hasan",
    role: "Captain, Friday Night FC · Dhaka",
  },
  {
    quote:
      "Managing incoming bookings used to happen over scattered calls. TurfSync lets me approve paid slots and track revenue per venue in seconds.",
    name: "Rafiqul Islam",
    role: "Turf Owner · Banani & Gulshan",
  },
  {
    quote:
      "Checking exact open hours before leaving home changed how we play badminton. Zero waiting around and crystal-clear BDT pricing.",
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
      "No. Once a slot is reserved and paid, it is locked on the schedule in real time and automatically disabled for everyone else.",
  },
  {
    question: "What currency are all turf prices listed in?",
    answer:
      "All hourly rates and booking receipts are shown in Bangladeshi Taka (BDT ৳) with secure Stripe Hosted Checkout.",
  },
  {
    question: "Are morning slots cheaper or easier to book than night slots?",
    answer:
      "Evening floodlight hours (17:00–23:00) fill up fastest across Dhaka and Sylhet. Morning slots (06:00–12:00) generally have the widest open availability.",
  },
  {
    question: "Can I book a venue for corporate cups or tournaments?",
    answer:
      "Yes! Reach out via our Contact page with your preferred sport, area, and schedule to coordinate multi-hour events and group bookings.",
  },
  {
    question: "How can I list my own sports venue?",
    answer:
      "Create a Turf Owner account from Sign Up, then publish your venue name, sport type, location, photos, and hourly BDT rate from your Owner Dashboard.",
  },
];

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />

      <main className="flex-1">
        {/* 1. Stadium Obsidian Hero */}
        <section className="relative overflow-hidden bg-zinc-950 text-white">
          <div
            className="pointer-events-none absolute inset-0 opacity-15"
            aria-hidden="true"
            style={{
              backgroundImage:
                "linear-gradient(to right, #a3e635 1px, transparent 1px), linear-gradient(to bottom, #a3e635 1px, transparent 1px)",
              backgroundSize: "52px 52px",
            }}
          />
          <div
            className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-lime-400/20 blur-3xl"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute -bottom-28 left-1/4 h-72 w-72 rounded-full bg-amber-400/10 blur-3xl"
            aria-hidden="true"
          />

          <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 py-16 sm:px-6 sm:py-24 lg:grid-cols-12 lg:px-8">
            <div className="space-y-6 lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-full border border-lime-400/40 bg-lime-400/15 px-3.5 py-1 text-xs font-semibold text-lime-300">
                <span
                  className="h-2 w-2 rounded-full bg-lime-400"
                  aria-hidden="true"
                />
                Night Floodlights · Open 06:00 – 23:00 Daily
              </div>

              <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl">
                Lock your{" "}
                <span className="text-lime-400">matchday pitch</span> before
                kickoff.
              </h1>

              <p className="max-w-xl text-base leading-relaxed text-stone-300 sm:text-lg">
                Discover football, cricket, badminton, and tennis turfs across
                Bangladesh. Check live hourly slots and confirm your match with
                clear BDT pricing.
              </p>

              <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center">
                <Link href="/turfs">
                  <Button
                    size="lg"
                    className="w-full font-semibold sm:w-auto"
                    rightIcon={<ArrowRight className="h-4 w-4" />}
                  >
                    Browse Turfs
                  </Button>
                </Link>
                <Link href="/signup">
                  <Button
                    variant="outline"
                    size="lg"
                    className="w-full border-zinc-700 bg-zinc-900 text-white hover:bg-zinc-800 hover:text-lime-300 sm:w-auto"
                  >
                    List Your Venue
                  </Button>
                </Link>
              </div>

              <div className="flex flex-wrap items-center gap-2 pt-2">
                <span className="mr-1 text-xs font-medium uppercase tracking-wider text-stone-300">
                  Quick filter:
                </span>
                {SPORT_CHIPS.map((chip) => (
                  <Link
                    key={chip.type}
                    href={`/turfs?sportType=${chip.type}`}
                    className="rounded-full border border-zinc-700 bg-zinc-900 px-3.5 py-1.5 text-xs font-semibold text-stone-200 transition-colors hover:border-lime-400 hover:bg-lime-400/15 hover:text-lime-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime-400"
                  >
                    {chip.label}
                  </Link>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-2xl border border-zinc-700 bg-zinc-900/90 p-6 shadow-2xl backdrop-blur-xs">
                <div className="flex items-center justify-between border-b border-zinc-800 pb-4">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-lime-400">
                      Matchday Slot Board
                    </p>
                    <p className="mt-0.5 text-lg font-bold text-white">
                      Today · 17 Hourly Windows
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-lime-400 px-2.5 py-1 text-xs font-bold text-zinc-950">
                    LIVE
                  </span>
                </div>

                <div className="mt-5 grid grid-cols-3 gap-2.5 text-xs">
                  <div className="rounded-xl border border-lime-400/50 bg-lime-400/15 p-3">
                    <p className="font-semibold text-lime-300">18:00-19:00</p>
                    <p className="mt-1 text-stone-200">Peak open</p>
                  </div>
                  <div className="rounded-xl border border-amber-400/40 bg-amber-400/10 p-3">
                    <p className="font-semibold text-amber-300">20:00-21:00</p>
                    <p className="mt-1 text-stone-200">Floodlit</p>
                  </div>
                  <div className="rounded-xl border border-zinc-700 bg-zinc-950/70 p-3">
                    <p className="font-semibold text-stone-300">21:00-22:00</p>
                    <p className="mt-1 text-zinc-400">Late game</p>
                  </div>
                </div>

                <ul className="mt-5 space-y-2.5 border-t border-zinc-800 pt-4 text-xs text-stone-300">
                  <li className="flex items-center gap-2">
                    <CheckCircle2
                      className="h-4 w-4 shrink-0 text-lime-400"
                      aria-hidden="true"
                    />
                    Instant slot locking prevents double bookings
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2
                      className="h-4 w-4 shrink-0 text-lime-400"
                      aria-hidden="true"
                    />
                    Stripe Hosted Checkout with clear BDT (৳) receipts
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2
                      className="h-4 w-4 shrink-0 text-lime-400"
                      aria-hidden="true"
                    />
                    Dashboards for Players, Owners &amp; Admins
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* 2. Electric Lime Stats Strip */}
        <section className="border-b border-lime-500/30 bg-lime-400 text-zinc-950">
          <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 gap-6 lg:grid-cols-4">
              {HERO_STATS.map((stat) => (
                <div
                  key={stat.label}
                  className="text-center lg:border-r lg:border-zinc-950/15 lg:last:border-r-0"
                >
                  <p className="text-2xl font-black tracking-tight text-zinc-950 sm:text-3xl">
                    {stat.value}
                  </p>
                  <p className="mt-0.5 text-xs font-bold uppercase tracking-wider text-zinc-900/75">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 3. Browse by Sport */}
        <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="mb-8 space-y-1">
            <p className="text-xs font-bold uppercase tracking-wider text-lime-700">
              Choose Your Arena
            </p>
            <h2 className="text-2xl font-extrabold tracking-tight text-zinc-950 sm:text-3xl">
              Browse by Sport
            </h2>
            <p className="text-sm text-zinc-600 sm:text-base">
              Pick the game you want to play and jump straight into available grounds.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {SPORT_CATEGORIES.map((sport) => (
              <Link
                key={sport.type}
                href={`/turfs?sportType=${sport.type}`}
                className="group flex flex-col rounded-2xl border border-stone-200 bg-white p-6 shadow-sm transition-all hover:-translate-y-0.5 hover:border-zinc-950 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime-500"
              >
                <div className="flex items-center justify-between gap-3">
                  <span
                    className={`inline-flex rounded-lg px-3 py-1 text-xs font-bold uppercase tracking-wider ${sport.pillClass}`}
                  >
                    {sport.label}
                  </span>
                  <ArrowRight
                    className="h-4 w-4 text-zinc-400 transition-transform group-hover:translate-x-1 group-hover:text-zinc-950"
                    aria-hidden="true"
                  />
                </div>
                <p className="mt-4 text-xs font-semibold uppercase tracking-wide text-zinc-500">
                  {sport.surface}
                </p>
                <p className="mt-1.5 flex-1 text-sm leading-relaxed text-zinc-600">
                  {sport.tagline}
                </p>
                <p className="mt-4 border-t border-stone-100 pt-3 text-sm font-bold text-zinc-950">
                  {sport.rateHint}
                </p>
              </Link>
            ))}
          </div>
        </section>

        {/* 4. Featured Turfs (Live API) */}
        <section className="border-y border-stone-200 bg-white">
          <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
            <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div className="space-y-1">
                <p className="text-xs font-bold uppercase tracking-wider text-lime-700">
                  Live Listings
                </p>
                <h2 className="text-2xl font-extrabold tracking-tight text-zinc-950 sm:text-3xl">
                  Featured Turfs
                </h2>
                <p className="text-sm text-zinc-600 sm:text-base">
                  Popular venues ready to book today with instant BDT rates.
                </p>
              </div>
              <Link href="/turfs" className="shrink-0">
                <Button
                  variant="secondary"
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

        {/* 5. Time Window Guide (NEW) */}
        <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="mx-auto mb-10 max-w-2xl space-y-2 text-center">
            <p className="text-xs font-bold uppercase tracking-wider text-lime-700">
              Play When It Suits You
            </p>
            <h2 className="text-2xl font-extrabold tracking-tight text-zinc-950 sm:text-3xl">
              Morning, Afternoon &amp; Night Sessions
            </h2>
            <p className="text-sm text-zinc-600 sm:text-base">
              Pick off-peak mornings for open availability or reserve floodlit
              evening games with your squad.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {TIME_WINDOWS.map((windowItem) => {
              const Icon = windowItem.icon;
              return (
                <div
                  key={windowItem.title}
                  className={
                    windowItem.highlight
                      ? "flex flex-col justify-between rounded-2xl border-2 border-lime-400 bg-zinc-950 p-7 text-white shadow-lg"
                      : "flex flex-col justify-between rounded-2xl border border-stone-200 bg-white p-7 shadow-sm"
                  }
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <div
                        className={
                          windowItem.highlight
                            ? "flex h-11 w-11 items-center justify-center rounded-xl bg-lime-400 text-zinc-950"
                            : "flex h-11 w-11 items-center justify-center rounded-xl bg-stone-100 text-zinc-950"
                        }
                      >
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <span
                        className={
                          windowItem.highlight
                            ? "rounded-full bg-amber-400 px-2.5 py-0.5 text-xs font-bold text-zinc-950"
                            : "rounded-full bg-lime-100 px-2.5 py-0.5 text-xs font-semibold text-lime-900"
                        }
                      >
                        {windowItem.tag}
                      </span>
                    </div>

                    <h3 className="mt-5 text-lg font-bold">{windowItem.title}</h3>
                    <p
                      className={
                        windowItem.highlight
                          ? "mt-1 text-2xl font-extrabold text-lime-400"
                          : "mt-1 text-2xl font-extrabold text-zinc-950"
                      }
                    >
                      {windowItem.hours}
                    </p>
                    <p
                      className={
                        windowItem.highlight
                          ? "mt-3 text-sm leading-relaxed text-stone-300"
                          : "mt-3 text-sm leading-relaxed text-zinc-600"
                      }
                    >
                      {windowItem.description}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-current/10">
                    <Link
                      href="/turfs"
                      className={
                        windowItem.highlight
                          ? "inline-flex items-center gap-1.5 text-sm font-semibold text-lime-400 hover:text-lime-300"
                          : "inline-flex items-center gap-1.5 text-sm font-semibold text-zinc-950 hover:text-lime-700"
                      }
                    >
                      Check open slots
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* 6. How It Works */}
        <section className="border-y border-stone-200 bg-white">
          <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
            <div className="mx-auto mb-10 max-w-xl space-y-2 text-center">
              <p className="text-xs font-bold uppercase tracking-wider text-lime-700">
                Simple Booking Flow
              </p>
              <h2 className="text-2xl font-extrabold tracking-tight text-zinc-950 sm:text-3xl">
                How It Works
              </h2>
              <p className="text-sm text-zinc-600 sm:text-base">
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
                    className="rounded-2xl border border-stone-200 bg-stone-50 p-7"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-zinc-950 text-lime-400 shadow-sm">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <span className="text-4xl font-black tracking-tight text-stone-300">
                        {item.step}
                      </span>
                    </div>
                    <h3 className="mt-5 text-lg font-bold text-zinc-950">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-zinc-600">
                      {item.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* 7. Venue Amenities & Standards (NEW) */}
        <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="mb-10 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div className="space-y-1">
              <p className="text-xs font-bold uppercase tracking-wider text-lime-700">
                Arena Standards
              </p>
              <h2 className="text-2xl font-extrabold tracking-tight text-zinc-950 sm:text-3xl">
                What to Expect at Our Venues
              </h2>
            </div>
            <p className="max-w-md text-sm text-zinc-600">
              Every TurfSync listing includes clear descriptions so your squad
              knows the pitch before you arrive.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {AMENITIES.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="flex items-start gap-4 rounded-xl border border-stone-200 bg-white p-5 shadow-sm"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-lime-100 text-lime-900">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-zinc-950">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-zinc-600">
                      {item.detail}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* 8. Why TurfSync (Night Stadium Bento) */}
        <section className="bg-zinc-950 text-white">
          <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
            <div className="mx-auto mb-12 max-w-2xl space-y-2 text-center">
              <Badge
                variant="slate"
                className="border-lime-400/40 bg-lime-400/15 text-lime-300"
              >
                Why TurfSync
              </Badge>
              <h2 className="text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
                Built for Real Matches &amp; Busy Grounds
              </h2>
              <p className="text-sm text-stone-300 sm:text-base">
                Every workflow is designed around fast booking for players and
                simple control for turf hosts.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {WHY_FEATURES.map((feature) => {
                const Icon = feature.icon;
                return (
                  <div
                    key={feature.title}
                    className="rounded-2xl border border-zinc-800 bg-zinc-900/80 p-6 transition-colors hover:border-lime-400/60"
                  >
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-lime-400/15 text-lime-400">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <h3 className="mt-4 text-base font-bold text-white">
                      {feature.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-stone-300">
                      {feature.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* 9. Corporate Leagues & Tournaments (NEW) */}
        <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="overflow-hidden rounded-2xl border border-amber-300/70 bg-amber-50/70 p-8 sm:p-10">
            <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
              <div className="space-y-4 lg:col-span-8">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-400 px-3 py-1 text-xs font-bold text-zinc-950">
                  <Trophy className="h-3.5 w-3.5" aria-hidden="true" />
                  Tournaments &amp; Office Cups
                </span>
                <h2 className="text-2xl font-extrabold tracking-tight text-zinc-950 sm:text-3xl">
                  Planning a corporate league, university cup, or Friday series?
                </h2>
                <p className="max-w-2xl text-sm leading-relaxed text-zinc-700 sm:text-base">
                  Reserve consecutive peak slots across top Dhaka and Sylhet
                  venues. Tell us your sport, preferred date, and team count —
                  we will help you coordinate the schedule.
                </p>
              </div>
              <div className="flex flex-wrap gap-3 lg:col-span-4 lg:justify-end">
                <Link href="/contact">
                  <Button
                    variant="secondary"
                    size="lg"
                    rightIcon={<ArrowRight className="h-4 w-4" />}
                  >
                    Plan an Event
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* 10. Popular Locations */}
        <section className="border-y border-stone-200 bg-white">
          <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
            <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div className="space-y-1">
                <p className="text-xs font-bold uppercase tracking-wider text-lime-700">
                  Neighborhoods
                </p>
                <h2 className="text-2xl font-extrabold tracking-tight text-zinc-950 sm:text-3xl">
                  Popular Areas
                </h2>
                <p className="text-sm text-zinc-600 sm:text-base">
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
                  className="group flex items-center justify-between gap-4 rounded-xl border border-stone-200 bg-stone-50 p-5 transition-all hover:border-zinc-950 hover:bg-white hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime-500"
                >
                  <div className="flex items-start gap-3.5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-zinc-950 text-lime-400">
                      <MapPin className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="text-sm font-bold text-zinc-950 group-hover:text-lime-700">
                        {loc.area}, {loc.city}
                      </h3>
                      <p className="mt-0.5 text-xs text-zinc-500">
                        {loc.label}
                      </p>
                    </div>
                  </div>
                  <ArrowRight
                    className="h-4 w-4 shrink-0 text-zinc-400 transition-transform group-hover:translate-x-1 group-hover:text-zinc-950"
                    aria-hidden="true"
                  />
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* 11. For Turf Owners Spotlight (NEW) */}
        <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-10 rounded-2xl border border-stone-200 bg-white p-8 shadow-sm lg:grid-cols-12 lg:p-12">
            <div className="space-y-5 lg:col-span-7">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-lime-100 px-3 py-1 text-xs font-bold text-lime-900">
                <Building2 className="h-3.5 w-3.5" aria-hidden="true" />
                For Turf Owners
              </span>
              <h2 className="text-2xl font-extrabold tracking-tight text-zinc-950 sm:text-3xl">
                Turn empty afternoon hours into predictable BDT revenue.
              </h2>
              <p className="text-sm leading-relaxed text-zinc-600 sm:text-base">
                List your pitches online, review paid booking requests in one
                queue, and monitor earnings per ground with real-time revenue
                charts.
              </p>
              <ul className="space-y-2.5 text-sm text-zinc-700">
                <li className="flex items-center gap-2">
                  <CheckCircle2
                    className="h-4 w-4 shrink-0 text-lime-700"
                    aria-hidden="true"
                  />
                  Add, edit, or pause turf listings anytime
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2
                    className="h-4 w-4 shrink-0 text-lime-700"
                    aria-hidden="true"
                  />
                  Approve paid bookings or mark completed games in one click
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2
                    className="h-4 w-4 shrink-0 text-lime-700"
                    aria-hidden="true"
                  />
                  Visual revenue breakdowns across every turf you manage
                </li>
              </ul>
              <div className="flex flex-wrap gap-3 pt-2">
                <Link href="/signup">
                  <Button
                    size="lg"
                    rightIcon={<ArrowRight className="h-4 w-4" />}
                  >
                    Register as Owner
                  </Button>
                </Link>
                <Link href="/about">
                  <Button variant="outline" size="lg">
                    Learn More
                  </Button>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-2xl bg-zinc-950 p-6 text-white shadow-xl">
                <div className="flex items-center justify-between border-b border-zinc-800 pb-4">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-lime-400">
                      Owner Snapshot
                    </p>
                    <p className="mt-0.5 text-base font-bold">
                      Weekly Venue Overview
                    </p>
                  </div>
                  <BarChart3
                    className="h-5 w-5 text-lime-400"
                    aria-hidden="true"
                  />
                </div>
                <div className="mt-5 grid grid-cols-2 gap-3">
                  <div className="rounded-xl bg-zinc-900 p-4">
                    <p className="text-xs text-zinc-400">Active Pitches</p>
                    <p className="mt-1 text-2xl font-black text-white">4</p>
                  </div>
                  <div className="rounded-xl bg-zinc-900 p-4">
                    <p className="text-xs text-zinc-400">Example Revenue</p>
                    <p className="mt-1 text-2xl font-black text-lime-400">
                      ৳8,700
                    </p>
                  </div>
                </div>
                <div className="mt-4 space-y-2.5 text-xs">
                  <div className="space-y-1">
                    <div className="flex justify-between text-stone-300">
                      <span>Football 7-a-Side</span>
                      <span className="font-semibold text-lime-300">৳3,500</span>
                    </div>
                    <div className="h-2 w-full overflow-hidden rounded-full bg-zinc-800">
                      <div className="h-full w-4/5 rounded-full bg-lime-400" />
                    </div>
                  </div>
                  <div className="space-y-1">
                    <div className="flex justify-between text-stone-300">
                      <span>Central 5-a-Side</span>
                      <span className="font-semibold text-lime-300">৳2,800</span>
                    </div>
                    <div className="h-2 w-full overflow-hidden rounded-full bg-zinc-800">
                      <div className="h-full w-3/5 rounded-full bg-lime-400/80" />
                    </div>
                  </div>
                  <div className="space-y-1">
                    <div className="flex justify-between text-stone-300">
                      <span>Indoor Cricket Cage</span>
                      <span className="font-semibold text-lime-300">৳2,400</span>
                    </div>
                    <div className="h-2 w-full overflow-hidden rounded-full bg-zinc-800">
                      <div className="h-full w-1/2 rounded-full bg-amber-400" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 12. Testimonials */}
        <section className="border-y border-stone-200 bg-white">
          <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
            <div className="mx-auto mb-10 max-w-xl space-y-2 text-center">
              <p className="text-xs font-bold uppercase tracking-wider text-lime-700">
                Matchday Stories
              </p>
              <h2 className="text-2xl font-extrabold tracking-tight text-zinc-950 sm:text-3xl">
                Trusted by Players &amp; Hosts
              </h2>
              <p className="text-sm text-zinc-600 sm:text-base">
                Real feedback from squads and turf owners booking every week.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
              {TESTIMONIALS.map((item) => (
                <figure
                  key={item.name}
                  className="flex flex-col justify-between rounded-2xl border border-stone-200 bg-stone-50 p-6"
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <Quote
                        className="h-6 w-6 text-lime-600"
                        aria-hidden="true"
                      />
                      <div
                        className="flex items-center gap-0.5 text-amber-500"
                        aria-label="5 out of 5 stars"
                      >
                        {Array.from({ length: 5 }).map((_, idx) => (
                          <Star
                            key={idx}
                            className="h-3.5 w-3.5 fill-current"
                            aria-hidden="true"
                          />
                        ))}
                      </div>
                    </div>
                    <blockquote className="text-sm leading-relaxed text-zinc-700">
                      &ldquo;{item.quote}&rdquo;
                    </blockquote>
                  </div>

                  <figcaption className="mt-6 border-t border-stone-200 pt-4">
                    <p className="text-sm font-bold text-zinc-950">
                      {item.name}
                    </p>
                    <p className="mt-0.5 text-xs text-zinc-500">{item.role}</p>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        {/* 13. FAQ */}
        <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <FaqSection items={HOME_FAQS} />
        </section>

        {/* 14. Dual Action Banner */}
        <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            <div className="relative overflow-hidden rounded-2xl bg-lime-400 p-8 text-zinc-950 shadow-sm sm:p-10">
              <div className="relative space-y-4">
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-zinc-950 text-lime-400">
                  <Clock className="h-5 w-5" aria-hidden="true" />
                </div>
                <h2 className="text-2xl font-extrabold tracking-tight sm:text-3xl">
                  Ready for Kickoff?
                </h2>
                <p className="max-w-md text-sm font-medium leading-relaxed text-zinc-900/80">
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

            <div className="relative overflow-hidden rounded-2xl bg-zinc-950 p-8 text-white shadow-sm sm:p-10">
              <div className="relative space-y-4">
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-lime-400/15 text-lime-400">
                  <Building2 className="h-5 w-5" aria-hidden="true" />
                </div>
                <h2 className="text-2xl font-extrabold tracking-tight sm:text-3xl">
                  Own a Sports Turf?
                </h2>
                <p className="max-w-md text-sm leading-relaxed text-stone-300">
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
                      className="border-zinc-700 bg-zinc-900 text-white hover:bg-zinc-800 hover:text-lime-300"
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
