"use client";

import { Suspense, useEffect, useRef } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useMutation } from "@tanstack/react-query";
import {
  ArrowRight,
  CalendarDays,
  CheckCircle2,
  Clock,
  Loader2,
  MapPin,
} from "lucide-react";
import { axiosInstance } from "@/lib/axiosInstance";
import { formatCurrency, formatDate, getErrorMessage } from "@/lib/utils";
import type { ApiResponse, VerifyPaymentResponse } from "@/types";
import { Navbar } from "@/components/shared/Navbar";
import { Footer } from "@/components/shared/Footer";
import { ErrorState } from "@/components/shared/ErrorState";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";

function PaymentSuccessContent() {
  const searchParams = useSearchParams();
  const sessionId = searchParams.get("session_id");
  const hasTriggeredRef = useRef(false);

  const verifyMutation = useMutation({
    mutationFn: async (id: string) => {
      const response = await axiosInstance.post<
        ApiResponse<VerifyPaymentResponse>
      >("/bookings/verify-payment", { sessionId: id });
      return response.data.data;
    },
  });

  useEffect(() => {
    if (!sessionId || hasTriggeredRef.current) {
      return;
    }
    hasTriggeredRef.current = true;
    verifyMutation.mutate(sessionId);
  }, [sessionId, verifyMutation]);

  if (!sessionId) {
    return (
      <div className="mx-auto max-w-lg">
        <ErrorState
          title="Missing payment reference"
          message="We could not find a checkout session for this page. Check your dashboard to see if your booking was recorded."
        />
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Link href="/player/dashboard">
            <Button>Go to My Dashboard</Button>
          </Link>
          <Link href="/turfs">
            <Button variant="outline">Browse Turfs</Button>
          </Link>
        </div>
      </div>
    );
  }

  if (verifyMutation.isPending || (!verifyMutation.isSuccess && !verifyMutation.isError)) {
    return (
      <Card className="mx-auto max-w-lg">
        <CardContent className="flex flex-col items-center py-14 text-center">
          <Loader2
            className="h-10 w-10 animate-spin text-lime-700"
            aria-hidden="true"
          />
          <h1 className="mt-5 text-xl font-bold text-zinc-950">
            Confirming your payment...
          </h1>
          <p className="mt-2 max-w-sm text-sm text-zinc-600">
            Please wait a moment while we verify your transaction and finalize
            your turf booking.
          </p>
        </CardContent>
      </Card>
    );
  }

  if (verifyMutation.isError) {
    return (
      <div className="mx-auto max-w-lg space-y-6">
        <ErrorState
          title="Could not verify your payment"
          message={getErrorMessage(
            verifyMutation.error,
            "Please retry verification or check your dashboard for the latest booking status."
          )}
          onRetry={() => verifyMutation.mutate(sessionId)}
        />
        <div className="flex flex-wrap justify-center gap-3">
          <Link href="/player/dashboard">
            <Button variant="outline">Go to My Dashboard</Button>
          </Link>
          <Link href="/turfs">
            <Button variant="ghost">Browse Turfs</Button>
          </Link>
        </div>
      </div>
    );
  }

  const verified = verifyMutation.data;
  const booking = verified?.booking;
  const turfName = booking?.turf?.name ?? verified?.turf?.name ?? "Turf Booking";
  const turfLocation = booking?.turf?.location ?? verified?.turf?.location;
  const bookingDate = booking?.bookingDate ?? verified?.bookingDate;
  const timeSlot = booking?.timeSlot ?? verified?.timeSlot;
  const amount =
    booking?.totalAmount ?? verified?.totalAmount ?? verified?.amount ?? 0;

  return (
    <Card className="mx-auto max-w-xl overflow-hidden">
      <div className="bg-zinc-950 px-6 py-8 text-center text-white">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-lime-400/20 text-lime-400">
          <CheckCircle2 className="h-8 w-8" aria-hidden="true" />
        </div>
        <h1 className="mt-4 text-2xl font-bold tracking-tight">
          Booking Confirmed!
        </h1>
        <p className="mt-1.5 text-sm text-lime-100">
          Your payment went through and your turf slot is now locked in.
        </p>
      </div>

      <CardHeader className="border-b border-stone-100 pb-4">
        <div className="flex items-center justify-between gap-3">
          <CardTitle className="text-lg">Payment Receipt</CardTitle>
          <Badge variant="blue">PAID</Badge>
        </div>
      </CardHeader>

      <CardContent className="space-y-5 pt-5">
        <div className="space-y-3 text-sm">
          <div className="flex items-start justify-between gap-4">
            <span className="text-zinc-600">Venue</span>
            <div className="text-right">
              <p className="font-semibold text-zinc-950">{turfName}</p>
              {turfLocation ? (
                <p className="mt-0.5 inline-flex items-center gap-1 text-xs text-zinc-500">
                  <MapPin className="h-3 w-3" aria-hidden="true" />
                  {turfLocation}
                </p>
              ) : null}
            </div>
          </div>

          {bookingDate ? (
            <div className="flex items-center justify-between gap-4">
              <span className="inline-flex items-center gap-1.5 text-zinc-600">
                <CalendarDays
                  className="h-4 w-4 text-zinc-400"
                  aria-hidden="true"
                />
                Match Date
              </span>
              <span className="font-semibold text-zinc-950">
                {formatDate(bookingDate)}
              </span>
            </div>
          ) : null}

          {timeSlot ? (
            <div className="flex items-center justify-between gap-4">
              <span className="inline-flex items-center gap-1.5 text-zinc-600">
                <Clock className="h-4 w-4 text-zinc-400" aria-hidden="true" />
                Time Slot
              </span>
              <span className="font-semibold text-zinc-950">{timeSlot}</span>
            </div>
          ) : null}

          <div className="flex items-center justify-between gap-4 border-t border-stone-100 pt-3">
            <span className="font-medium text-zinc-700">Amount Paid</span>
            <span className="text-xl font-extrabold text-lime-700">
              {formatCurrency(amount)}
            </span>
          </div>
        </div>

        <div className="flex flex-col gap-2.5 pt-2 sm:flex-row">
          <Link href="/player/dashboard" className="flex-1">
            <Button
              size="lg"
              className="w-full"
              rightIcon={<ArrowRight className="h-4 w-4" />}
            >
              Go to My Dashboard
            </Button>
          </Link>
          <Link href="/turfs" className="flex-1">
            <Button variant="outline" size="lg" className="w-full">
              Browse More Turfs
            </Button>
          </Link>
        </div>
      </CardContent>
    </Card>
  );
}

function PaymentSuccessFallback() {
  return (
    <Card className="mx-auto max-w-lg">
      <CardContent className="flex flex-col items-center py-14 text-center">
        <Loader2
          className="h-10 w-10 animate-spin text-lime-700"
          aria-hidden="true"
        />
        <p className="mt-4 text-sm text-zinc-600">Loading payment details...</p>
      </CardContent>
    </Card>
  );
}

export default function PaymentSuccessPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex flex-1 items-center justify-center px-4 py-12 sm:px-6 lg:px-8">
        <Suspense fallback={<PaymentSuccessFallback />}>
          <PaymentSuccessContent />
        </Suspense>
      </main>
      <Footer />
    </div>
  );
}
