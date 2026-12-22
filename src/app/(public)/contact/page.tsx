"use client";

import { useState } from "react";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  Mail,
  MapPin,
  MessageSquare,
  Phone,
  Send,
} from "lucide-react";
import { toast } from "sonner";
import { z } from "zod";
import { Navbar } from "@/components/shared/Navbar";
import { Footer } from "@/components/shared/Footer";
import { FaqSection, type FaqItem } from "@/components/shared/FaqSection";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { Input } from "@/components/ui/Input";

const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Please enter your name")
    .max(80, "Name is too long"),
  email: z
    .string()
    .trim()
    .min(1, "Email is required")
    .email("Please enter a valid email address"),
  topic: z.enum(["BOOKING", "OWNER", "PARTNERSHIP", "GENERAL"]),
  message: z
    .string()
    .trim()
    .min(10, "Please write at least 10 characters")
    .max(1000, "Message must be under 1000 characters"),
});

type ContactFormValues = z.infer<typeof contactSchema>;

const CONTACT_CARDS = [
  {
    icon: Mail,
    title: "Email Support",
    value: "support@turfsync.bd",
    hint: "We typically reply within a few business hours.",
    href: "mailto:support@turfsync.bd",
  },
  {
    icon: Phone,
    title: "Phone & WhatsApp",
    value: "+880 1700-000000",
    hint: "Available daily for urgent booking questions.",
    href: "tel:+8801700000000",
  },
  {
    icon: MapPin,
    title: "Office Location",
    value: "Banani, Dhaka 1213",
    hint: "Visit by appointment for venue partnerships.",
    href: "/turfs?location=Banani",
  },
] as const;

const CONTACT_FAQS: readonly FaqItem[] = [
  {
    question: "How quickly do you onboard a new turf venue?",
    answer:
      "You can sign up as a Turf Owner immediately and publish your first ground right from your dashboard. Reach out if you need help with photos or pricing setup.",
  },
  {
    question: "What if my payment succeeded but I don't see my booking?",
    answer:
      "Send us your email, turf name, and match date via the form above. We will verify the Stripe checkout session and confirm your slot right away.",
  },
  {
    question: "Can I arrange recurring corporate or tournament bookings?",
    answer:
      "Yes! Choose Partnership in the topic selector above and share your preferred sport, area, and expected schedule.",
  },
];

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: "",
      email: "",
      topic: "BOOKING",
      message: "",
    },
  });

  const onSubmit = async (): Promise<void> => {
    await new Promise((resolve) => window.setTimeout(resolve, 450));
    setSubmitted(true);
    toast.success("Message received! Our team will get back to you soon.");
    reset();
  };

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />

      <main className="flex-1">
        {/* Hero */}
        <section className="relative overflow-hidden bg-slate-900 text-white">
          <div
            className="pointer-events-none absolute inset-0 opacity-15"
            aria-hidden="true"
            style={{
              backgroundImage:
                "linear-gradient(to right, #10b981 1px, transparent 1px), linear-gradient(to bottom, #10b981 1px, transparent 1px)",
              backgroundSize: "44px 44px",
            }}
          />
          <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
            <div className="max-w-2xl space-y-4">
              <Badge
                variant="slate"
                className="border-emerald-500/40 bg-emerald-500/15 text-emerald-300"
              >
                Contact TurfSync
              </Badge>
              <h1 className="text-3xl font-extrabold tracking-tight sm:text-5xl">
                Questions about a booking or want to{" "}
                <span className="text-emerald-400">list your turf</span>?
              </h1>
              <p className="text-base leading-relaxed text-slate-300 sm:text-lg">
                Reach out to our team for booking help, venue onboarding,
                tournament scheduling, or partnership inquiries.
              </p>
            </div>
          </div>
        </section>

        {/* Contact Info Cards */}
        <section className="mx-auto max-w-7xl px-4 -mt-8 relative z-10 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            {CONTACT_CARDS.map((card) => {
              const Icon = card.icon;
              const isInternal = card.href.startsWith("/");
              const content = (
                <div className="flex h-full flex-col rounded-xl border border-slate-200 bg-white p-6 shadow-md transition-all hover:border-emerald-300 hover:shadow-lg">
                  <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-emerald-50 text-emerald-600">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h2 className="mt-4 text-sm font-semibold uppercase tracking-wider text-slate-500">
                    {card.title}
                  </h2>
                  <p className="mt-1 text-lg font-bold text-slate-900">
                    {card.value}
                  </p>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                    {card.hint}
                  </p>
                </div>
              );

              return isInternal ? (
                <Link key={card.title} href={card.href} className="block">
                  {content}
                </Link>
              ) : (
                <a key={card.title} href={card.href} className="block">
                  {content}
                </a>
              );
            })}
          </div>
        </section>

        {/* Contact Form + Support Hours */}
        <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <Card>
                <CardHeader className="border-b border-slate-100 pb-4">
                  <CardTitle className="flex items-center gap-2 text-xl">
                    <MessageSquare
                      className="h-5 w-5 text-emerald-600"
                      aria-hidden="true"
                    />
                    Send Us a Message
                  </CardTitle>
                </CardHeader>
                <CardContent className="pt-6">
                  {submitted ? (
                    <div className="flex flex-col items-center py-10 text-center">
                      <div className="flex h-14 w-14 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
                        <CheckCircle2 className="h-8 w-8" aria-hidden="true" />
                      </div>
                      <h3 className="mt-4 text-xl font-bold text-slate-900">
                        Thanks for reaching out!
                      </h3>
                      <p className="mt-2 max-w-md text-sm text-slate-600">
                        Your message has been sent. Our support team will reply
                        to your email shortly.
                      </p>
                      <Button
                        variant="outline"
                        className="mt-6"
                        onClick={() => setSubmitted(false)}
                      >
                        Send Another Message
                      </Button>
                    </div>
                  ) : (
                    <form
                      onSubmit={handleSubmit(onSubmit)}
                      className="space-y-4"
                      noValidate
                    >
                      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        <Input
                          label="Full Name"
                          placeholder="Your name"
                          error={errors.name?.message}
                          disabled={isSubmitting}
                          {...register("name")}
                        />
                        <Input
                          label="Email Address"
                          type="email"
                          placeholder="you@example.com"
                          error={errors.email?.message}
                          disabled={isSubmitting}
                          {...register("email")}
                        />
                      </div>

                      <div className="space-y-1.5">
                        <label
                          htmlFor="contact-topic"
                          className="block text-sm font-medium text-slate-700"
                        >
                          Topic
                        </label>
                        <select
                          id="contact-topic"
                          disabled={isSubmitting}
                          className="h-10 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-900 transition-colors focus:border-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-600/20 disabled:bg-slate-100"
                          {...register("topic")}
                        >
                          <option value="BOOKING">Booking &amp; Payment Support</option>
                          <option value="OWNER">List a Turf / Owner Help</option>
                          <option value="PARTNERSHIP">Tournaments &amp; Partnerships</option>
                          <option value="GENERAL">General Inquiry</option>
                        </select>
                      </div>

                      <div className="space-y-1.5">
                        <label
                          htmlFor="contact-message"
                          className="block text-sm font-medium text-slate-700"
                        >
                          Message
                        </label>
                        <textarea
                          id="contact-message"
                          rows={5}
                          disabled={isSubmitting}
                          placeholder="Tell us how we can help..."
                          className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 transition-colors focus:border-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-600/20 disabled:bg-slate-100"
                          {...register("message")}
                        />
                        {errors.message?.message ? (
                          <p role="alert" className="text-xs font-medium text-rose-600">
                            {errors.message.message}
                          </p>
                        ) : null}
                      </div>

                      <Button
                        type="submit"
                        size="lg"
                        className="w-full sm:w-auto"
                        isLoading={isSubmitting}
                        disabled={isSubmitting}
                        rightIcon={<Send className="h-4 w-4" />}
                      >
                        Send Message
                      </Button>
                    </form>
                  )}
                </CardContent>
              </Card>
            </div>

            <div className="space-y-6 lg:col-span-5">
              <div className="rounded-xl border border-slate-200 bg-slate-900 p-6 text-white shadow-sm sm:p-7">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-500/15 text-emerald-400">
                  <Clock className="h-5 w-5" aria-hidden="true" />
                </div>
                <h2 className="mt-4 text-lg font-bold">Support Hours</h2>
                <p className="mt-1 text-sm text-slate-300">
                  Our team is available across peak match hours every day.
                </p>

                <dl className="mt-5 space-y-3 border-t border-slate-800 pt-5 text-sm">
                  <div className="flex items-center justify-between">
                    <dt className="text-slate-400">Saturday – Thursday</dt>
                    <dd className="font-semibold text-white">09:00 – 22:00</dd>
                  </div>
                  <div className="flex items-center justify-between">
                    <dt className="text-slate-400">Friday</dt>
                    <dd className="font-semibold text-white">14:00 – 22:00</dd>
                  </div>
                  <div className="flex items-center justify-between">
                    <dt className="text-slate-400">Typical Response</dt>
                    <dd className="font-semibold text-emerald-400">Under 3 hours</dd>
                  </div>
                </dl>
              </div>

              <Card>
                <CardContent className="space-y-3 p-6">
                  <h2 className="text-base font-bold text-slate-900">
                    Need to book a turf right now?
                  </h2>
                  <p className="text-sm text-slate-600">
                    Skip the wait — browse live hourly slots and lock in your
                    pitch directly online.
                  </p>
                  <Link href="/turfs" className="inline-block pt-1">
                    <Button
                      variant="outline"
                      size="sm"
                      rightIcon={<ArrowRight className="h-4 w-4" />}
                    >
                      Browse Turfs
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="border-t border-slate-200 bg-white">
          <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
            <FaqSection
              title="Common Support Questions"
              description="Answers to the most frequent questions from players and turf owners."
              items={CONTACT_FAQS}
            />
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
