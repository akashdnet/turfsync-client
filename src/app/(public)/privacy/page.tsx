import type { Metadata } from "next";
import Link from "next/link";
import { ShieldCheck } from "lucide-react";
import { Navbar } from "@/components/shared/Navbar";
import { Footer } from "@/components/shared/Footer";
import { Badge } from "@/components/ui/Badge";

export const metadata: Metadata = {
  title: "Privacy Policy — TurfSync",
  description:
    "How TurfSync collects, uses, and protects your account and booking information.",
};

const SECTIONS = [
  {
    title: "1. Information We Collect",
    body: "When you create an account, sign in with Google, or book a turf slot, we collect your name, email address, optional profile photo, and booking history (venue, date, time slot, and payment status). Payment card details are handled directly by Stripe and are never stored on TurfSync servers.",
  },
  {
    title: "2. How We Use Your Information",
    body: "We use your information to authenticate your account, prevent double-booked time slots, display your booking receipts and dashboards, send booking status updates, and respond to support inquiries.",
  },
  {
    title: "3. Google Sign-In Data",
    body: "If you choose Continue with Google, TurfSync only requests basic OpenID profile information (name, email address, and profile avatar) to create or link your TurfSync account. We do not access your contacts, files, emails, or calendar.",
  },
  {
    title: "4. Data Sharing & Security",
    body: "Booking details needed to host your match (your name, email, date, and slot) are shared with the respective turf owner. We do not sell or rent your personal information to third parties. Protected endpoints require verified authentication tokens over HTTPS.",
  },
  {
    title: "5. Your Choices & Deletion",
    body: "You can log out at any time, cancel eligible bookings from your dashboard, or contact us to request removal of your account data.",
  },
] as const;

export default function PrivacyPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />

      <main className="flex-1">
        <section className="bg-slate-900 text-white">
          <div className="mx-auto max-w-4xl px-4 py-14 sm:px-6 lg:px-8">
            <Badge
              variant="slate"
              className="border-emerald-500/40 bg-emerald-500/15 text-emerald-300"
            >
              Legal &amp; Privacy
            </Badge>
            <h1 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-4xl">
              Privacy Policy
            </h1>
            <p className="mt-2 text-sm text-slate-300 sm:text-base">
              Last updated: December 2026 · TurfSync Sports Venue Booking Platform
            </p>
          </div>
        </section>

        <section className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-10 space-y-8">
            <div className="flex items-start gap-3 rounded-xl border border-emerald-200 bg-emerald-50/70 p-4 text-sm text-emerald-950">
              <ShieldCheck
                className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600"
                aria-hidden="true"
              />
              <p>
                TurfSync respects your privacy. We only collect the minimal
                information needed to manage your sports turf bookings and
                account securely.
              </p>
            </div>

            <div className="space-y-6">
              {SECTIONS.map((section) => (
                <div key={section.title} className="space-y-2">
                  <h2 className="text-lg font-bold text-slate-900">
                    {section.title}
                  </h2>
                  <p className="text-sm leading-relaxed text-slate-600">
                    {section.body}
                  </p>
                </div>
              ))}
            </div>

            <div className="border-t border-slate-200 pt-6 text-sm text-slate-600">
              Questions about privacy or your data? Visit our{" "}
              <Link
                href="/contact"
                className="font-semibold text-emerald-600 hover:underline"
              >
                Contact page
              </Link>{" "}
              or email{" "}
              <a
                href="mailto:support@turfsync.bd"
                className="font-semibold text-emerald-600 hover:underline"
              >
                support@turfsync.bd
              </a>
              .
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
