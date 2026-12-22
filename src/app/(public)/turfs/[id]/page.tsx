"use client";

import { useMemo, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import axios from "axios";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  ArrowLeft,
  CalendarDays,
  Clock,
  Info,
  MapPin,
  ShieldCheck,
  User as UserIcon,
} from "lucide-react";
import { toast } from "sonner";
import {
  AUTH_CHANGE_EVENT,
  USER_STORAGE_KEY,
  getAccessToken,
  getStoredUser,
  isAccessTokenValid,
} from "@/lib/auth";
import { axiosInstance } from "@/lib/axiosInstance";
import { formatCurrency, formatDate, getErrorMessage } from "@/lib/utils";
import type {
  ApiResponse,
  CreateBookingPayload,
  CreateBookingResponse,
  SportType,
  Turf,
  User,
} from "@/types";
import { Navbar } from "@/components/shared/Navbar";
import { Footer } from "@/components/shared/Footer";
import { ErrorState } from "@/components/shared/ErrorState";
import { Badge, type BadgeVariant } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { Skeleton } from "@/components/ui/Skeleton";
import {
  SlotPicker,
  getTodayLocalDate,
} from "@/components/turfs/SlotPicker";

const SPORT_BADGE_VARIANTS: Record<SportType, BadgeVariant> = {
  FOOTBALL: "emerald",
  CRICKET: "blue",
  BADMINTON: "teal",
  TENNIS: "amber",
};

const SPORT_LABELS: Record<SportType, string> = {
  FOOTBALL: "Football",
  CRICKET: "Cricket",
  BADMINTON: "Badminton",
  TENNIS: "Tennis",
};

function subscribeToAuth(onStoreChange: () => void): () => void {
  const handleStorage = (event: StorageEvent): void => {
    if (event.key === USER_STORAGE_KEY || event.key === null) {
      onStoreChange();
    }
  };

  window.addEventListener(AUTH_CHANGE_EVENT, onStoreChange);
  window.addEventListener("storage", handleStorage);

  return () => {
    window.removeEventListener(AUTH_CHANGE_EVENT, onStoreChange);
    window.removeEventListener("storage", handleStorage);
  };
}

function getAuthSnapshot(): string | null {
  const token = getAccessToken();
  if (!token || !isAccessTokenValid(token)) {
    return null;
  }
  try {
    return window.localStorage.getItem(USER_STORAGE_KEY);
  } catch {
    return null;
  }
}

function getServerAuthSnapshot(): undefined {
  return undefined;
}

export default function TurfDetailsPage() {
  const params = useParams<{ id: string }>();
  const router = useRouter();
  const queryClient = useQueryClient();
  const turfId = params?.id ?? "";

  const [selectedDate, setSelectedDate] = useState<string>(() =>
    getTodayLocalDate()
  );
  const [selectedSlot, setSelectedSlot] = useState<string | null>(null);
  const [imageFailed, setImageFailed] = useState(false);

  const authSnapshot = useSyncExternalStore(
    subscribeToAuth,
    getAuthSnapshot,
    getServerAuthSnapshot
  );

  const isAuthReady = authSnapshot !== undefined;
  const user: User | null = useMemo(() => {
    if (!authSnapshot) {
      return null;
    }
    return getStoredUser();
  }, [authSnapshot]);

  const {
    data: turf,
    isLoading,
    isError,
    error,
    refetch,
  } = useQuery({
    queryKey: ["turf-detail", turfId],
    queryFn: async () => {
      const response = await axiosInstance.get<ApiResponse<Turf>>(
        `/turfs/${turfId}`
      );
      return response.data.data;
    },
    enabled: Boolean(turfId),
  });

  const bookingMutation = useMutation({
    mutationFn: async (payload: CreateBookingPayload) => {
      const response = await axiosInstance.post<
        ApiResponse<CreateBookingResponse>
      >("/bookings", payload);
      return response.data;
    },
    onSuccess: (responsePayload) => {
      const checkoutUrl =
        responsePayload.data?.checkoutUrl ??
        responsePayload.data?.booking?.checkoutUrl;

      if (checkoutUrl) {
        toast.success("Slot reserved! Redirecting to secure payment...");
        window.location.assign(checkoutUrl);
        return;
      }

      toast.success("Booking created successfully!");
      void queryClient.invalidateQueries({
        queryKey: ["turf-slots", turfId, selectedDate],
      });
      router.push("/player/dashboard");
    },
    onError: (mutationError: unknown) => {
      if (
        axios.isAxiosError(mutationError) &&
        mutationError.response?.status === 409
      ) {
        toast.error(
          "This slot was just booked by someone else. Please pick another time."
        );
        setSelectedSlot(null);
        void queryClient.invalidateQueries({
          queryKey: ["turf-slots", turfId, selectedDate],
        });
        return;
      }

      toast.error(
        getErrorMessage(
          mutationError,
          "Could not start checkout for this slot. Please try again."
        )
      );
    },
  });

  const handleBookClick = (): void => {
    if (!user) {
      router.push(`/login?redirect=${encodeURIComponent(`/turfs/${turfId}`)}`);
      return;
    }

    if (user.role !== "PLAYER") {
      toast.info("Switch to a Player account to book slots.");
      return;
    }

    if (!selectedSlot) {
      toast.error("Please select an available time slot first.");
      return;
    }

    bookingMutation.mutate({
      turfId,
      bookingDate: selectedDate,
      timeSlot: selectedSlot,
    });
  };

  const isNonPlayer = isAuthReady && user !== null && user.role !== "PLAYER";

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />

      <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-8 sm:px-6 lg:px-8">
        <div className="mb-6">
          <Link
            href="/turfs"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 transition-colors hover:text-emerald-700"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Back to all turfs
          </Link>
        </div>

        {isLoading ? (
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="space-y-6 lg:col-span-8">
              <Skeleton className="aspect-[16/9] w-full rounded-2xl" />
              <Skeleton className="h-8 w-2/3" />
              <Skeleton className="h-4 w-1/3" />
              <Skeleton className="h-24 w-full" />
              <Skeleton className="h-64 w-full rounded-xl" />
            </div>
            <div className="lg:col-span-4">
              <Skeleton className="h-80 w-full rounded-xl" />
            </div>
          </div>
        ) : isError || !turf ? (
          <ErrorState
            title="Could not load this turf"
            message={getErrorMessage(
              error,
              "The venue may have been removed or is temporarily unavailable."
            )}
            onRetry={() => {
              void refetch();
            }}
          />
        ) : (
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="space-y-8 lg:col-span-8">
              <div className="overflow-hidden rounded-2xl border border-slate-200 bg-slate-900 shadow-sm">
                {turf.imageUrl && !imageFailed ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={turf.imageUrl}
                    alt={turf.name}
                    onError={() => setImageFailed(true)}
                    className="aspect-[16/9] w-full object-cover"
                  />
                ) : (
                  <div className="flex aspect-[16/9] w-full flex-col items-center justify-center text-emerald-400">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="h-14 w-14 opacity-80"
                      aria-hidden="true"
                    >
                      <rect x="2" y="5" width="20" height="14" rx="2" />
                      <line x1="12" y1="5" x2="12" y2="19" />
                      <circle cx="12" cy="12" r="3" />
                    </svg>
                    <span className="mt-2 text-sm font-medium text-slate-300">
                      {SPORT_LABELS[turf.sportType]} Venue
                    </span>
                  </div>
                )}
              </div>

              <div className="space-y-4">
                <div className="flex flex-wrap items-center gap-2.5">
                  <Badge variant={SPORT_BADGE_VARIANTS[turf.sportType]}>
                    {SPORT_LABELS[turf.sportType]}
                  </Badge>
                  <span className="inline-flex items-center gap-1.5 text-sm text-slate-600">
                    <MapPin
                      className="h-4 w-4 text-emerald-600"
                      aria-hidden="true"
                    />
                    {turf.location}
                  </span>
                </div>

                <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
                  {turf.name}
                </h1>

                <p className="text-base leading-relaxed text-slate-600">
                  {turf.description}
                </p>

                {turf.owner?.name ? (
                  <div className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-sm text-slate-700">
                    <UserIcon
                      className="h-4 w-4 text-slate-400"
                      aria-hidden="true"
                    />
                    <span>
                      Hosted by{" "}
                      <span className="font-semibold text-slate-900">
                        {turf.owner.name}
                      </span>
                    </span>
                  </div>
                ) : null}
              </div>

              <Card>
                <CardHeader className="border-b border-slate-100 pb-4">
                  <CardTitle className="text-xl">Choose Date &amp; Time</CardTitle>
                </CardHeader>
                <CardContent className="pt-6">
                  <SlotPicker
                    turfId={turf.id}
                    selectedDate={selectedDate}
                    selectedSlot={selectedSlot}
                    onDateChange={setSelectedDate}
                    onSlotSelect={setSelectedSlot}
                  />
                </CardContent>
              </Card>
            </div>

            <div className="lg:col-span-4">
              <div className="lg:sticky lg:top-24">
                <Card>
                  <CardHeader className="border-b border-slate-100 pb-4">
                    <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                      Booking Summary
                    </p>
                    <p className="mt-1 text-3xl font-extrabold text-slate-900">
                      {formatCurrency(turf.pricePerHour)}
                      <span className="text-sm font-medium text-slate-500">
                        {" "}
                        / hour
                      </span>
                    </p>
                  </CardHeader>

                  <CardContent className="space-y-5 pt-5">
                    <div className="space-y-3 text-sm">
                      <div className="flex items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1.5 text-slate-600">
                          <CalendarDays
                            className="h-4 w-4 text-slate-400"
                            aria-hidden="true"
                          />
                          Date
                        </span>
                        <span className="font-semibold text-slate-900">
                          {formatDate(selectedDate)}
                        </span>
                      </div>

                      <div className="flex items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1.5 text-slate-600">
                          <Clock
                            className="h-4 w-4 text-slate-400"
                            aria-hidden="true"
                          />
                          Time Slot
                        </span>
                        <span className="font-semibold text-slate-900">
                          {selectedSlot ?? "Not selected"}
                        </span>
                      </div>

                      <div className="flex items-center justify-between gap-2 border-t border-slate-100 pt-3">
                        <span className="font-medium text-slate-700">
                          Total Payable
                        </span>
                        <span className="text-lg font-bold text-emerald-700">
                          {formatCurrency(selectedSlot ? turf.pricePerHour : 0)}
                        </span>
                      </div>
                    </div>

                    {isNonPlayer ? (
                      <div
                        role="status"
                        className="flex items-start gap-2.5 rounded-lg border border-amber-200 bg-amber-50 p-3.5 text-xs leading-relaxed text-amber-900"
                      >
                        <Info
                          className="mt-0.5 h-4 w-4 shrink-0 text-amber-600"
                          aria-hidden="true"
                        />
                        <span>Switch to a Player account to book slots.</span>
                      </div>
                    ) : null}

                    <Button
                      size="lg"
                      className="w-full"
                      onClick={handleBookClick}
                      isLoading={bookingMutation.isPending}
                      disabled={
                        isNonPlayer ||
                        bookingMutation.isPending ||
                        (Boolean(user) && !selectedSlot)
                      }
                    >
                      {!isAuthReady
                        ? "Book & Pay Now"
                        : !user
                          ? "Sign in to Book"
                          : isNonPlayer
                            ? "Player Account Required"
                            : selectedSlot
                              ? "Book & Pay Now"
                              : "Select a Time Slot"}
                    </Button>

                    <p className="flex items-center justify-center gap-1.5 text-xs text-slate-500">
                      <ShieldCheck
                        className="h-3.5 w-3.5 text-emerald-600"
                        aria-hidden="true"
                      />
                      Secure checkout powered by Stripe (BDT ৳)
                    </p>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}
