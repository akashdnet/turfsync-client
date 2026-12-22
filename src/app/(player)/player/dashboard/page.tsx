"use client";

import { useState } from "react";
import Link from "next/link";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  ArrowRight,
  CalendarCheck,
  CalendarClock,
  CheckCircle2,
  Trash2,
  Wallet,
  XCircle,
} from "lucide-react";
import { toast } from "sonner";
import { axiosInstance } from "@/lib/axiosInstance";
import { cn, formatCurrency, formatDate, getErrorMessage } from "@/lib/utils";
import type {
  ApiResponse,
  Booking,
  BookingStatus,
  PlayerDashboardStats,
} from "@/types";
import { StatCard, StatCardSkeleton } from "@/components/shared/StatCard";
import { StatusBadge } from "@/components/dashboard/StatusBadge";
import { EmptyState } from "@/components/shared/EmptyState";
import { ErrorState } from "@/components/shared/ErrorState";
import { Pagination } from "@/components/shared/Pagination";
import { Button } from "@/components/ui/Button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { Modal } from "@/components/ui/Modal";
import { Skeleton } from "@/components/ui/Skeleton";

type StatusFilter = "ALL" | BookingStatus;

const STATUS_TABS: ReadonlyArray<{ value: StatusFilter; label: string }> = [
  { value: "ALL", label: "All" },
  { value: "PENDING", label: "Pending" },
  { value: "PAID", label: "Paid" },
  { value: "APPROVED", label: "Approved" },
  { value: "COMPLETED", label: "Completed" },
  { value: "CANCELLED", label: "Cancelled" },
];

const PAGE_LIMIT = 6;

interface PendingAction {
  type: "cancel" | "delete";
  booking: Booking;
}

export default function PlayerDashboardPage() {
  const queryClient = useQueryClient();
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("ALL");
  const [page, setPage] = useState(1);
  const [pendingAction, setPendingAction] = useState<PendingAction | null>(
    null
  );

  const statsQuery = useQuery({
    queryKey: ["dashboard-stats", "PLAYER"],
    queryFn: async () => {
      const response = await axiosInstance.get<
        ApiResponse<PlayerDashboardStats>
      >("/dashboard/stats");
      return response.data.data;
    },
  });

  const bookingsQuery = useQuery({
    queryKey: ["player-bookings", statusFilter, page],
    queryFn: async () => {
      const params: Record<string, string | number> = {
        page,
        limit: PAGE_LIMIT,
      };
      if (statusFilter !== "ALL") {
        params.status = statusFilter;
      }
      const response = await axiosInstance.get<ApiResponse<Booking[]>>(
        "/bookings/my",
        { params }
      );
      return response.data;
    },
  });

  const cancelMutation = useMutation({
    mutationFn: async (bookingId: string) => {
      const response = await axiosInstance.patch<ApiResponse<Booking>>(
        `/bookings/${bookingId}/status`,
        { status: "CANCELLED" }
      );
      return response.data;
    },
    onSuccess: () => {
      toast.success("Booking cancelled.");
      setPendingAction(null);
      void queryClient.invalidateQueries({ queryKey: ["player-bookings"] });
      void queryClient.invalidateQueries({ queryKey: ["dashboard-stats"] });
      void queryClient.invalidateQueries({ queryKey: ["turf-slots"] });
    },
    onError: (error: unknown) => {
      toast.error(getErrorMessage(error, "Could not cancel this booking."));
    },
  });

  const deleteMutation = useMutation({
    mutationFn: async (bookingId: string) => {
      const response = await axiosInstance.delete<ApiResponse<null>>(
        `/bookings/${bookingId}`
      );
      return response.data;
    },
    onSuccess: () => {
      toast.success("Booking removed.");
      setPendingAction(null);
      void queryClient.invalidateQueries({ queryKey: ["player-bookings"] });
      void queryClient.invalidateQueries({ queryKey: ["dashboard-stats"] });
    },
    onError: (error: unknown) => {
      toast.error(getErrorMessage(error, "Could not delete this booking."));
    },
  });

  const handleConfirmAction = (): void => {
    if (!pendingAction) {
      return;
    }
    if (pendingAction.type === "cancel") {
      cancelMutation.mutate(pendingAction.booking.id);
    } else {
      deleteMutation.mutate(pendingAction.booking.id);
    }
  };

  const isActionPending = cancelMutation.isPending || deleteMutation.isPending;
  const stats = statsQuery.data;
  const bookings = bookingsQuery.data?.data ?? [];
  const meta = bookingsQuery.data?.meta;

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div className="space-y-1">
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            Player Dashboard
          </h1>
          <p className="text-sm text-slate-600">
            Track upcoming matches, payment receipts, and booking history.
          </p>
        </div>
        <Link href="/turfs" className="shrink-0">
          <Button rightIcon={<ArrowRight className="h-4 w-4" />}>
            Book a Turf
          </Button>
        </Link>
      </div>

      {statsQuery.isLoading ? (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {Array.from({ length: 4 }).map((_, index) => (
            <StatCardSkeleton key={index} />
          ))}
        </div>
      ) : statsQuery.isError ? (
        <ErrorState
          title="Could not load summary metrics"
          message={getErrorMessage(statsQuery.error)}
          onRetry={() => {
            void statsQuery.refetch();
          }}
        />
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <StatCard
            title="Total Bookings"
            value={stats?.totalBookings ?? 0}
            icon={<CalendarCheck className="h-5 w-5" aria-hidden="true" />}
          />
          <StatCard
            title="Active Bookings"
            value={stats?.activeBookings ?? 0}
            icon={<CalendarClock className="h-5 w-5" aria-hidden="true" />}
          />
          <StatCard
            title="Completed"
            value={stats?.completedBookings ?? 0}
            icon={<CheckCircle2 className="h-5 w-5" aria-hidden="true" />}
          />
          <StatCard
            title="Total Spent"
            value={formatCurrency(stats?.totalSpent ?? 0)}
            icon={<Wallet className="h-5 w-5" aria-hidden="true" />}
          />
        </div>
      )}

      <Card>
        <CardHeader className="space-y-4 border-b border-slate-100 pb-4">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <CardTitle className="text-lg">Bookings &amp; Payment History</CardTitle>
            {meta ? (
              <span className="text-xs font-medium text-slate-500">
                {meta.total} {meta.total === 1 ? "booking" : "bookings"}
              </span>
            ) : null}
          </div>

          <div
            role="tablist"
            aria-label="Filter bookings by status"
            className="flex flex-wrap gap-1.5"
          >
            {STATUS_TABS.map((tab) => {
              const isActive = statusFilter === tab.value;
              return (
                <button
                  key={tab.value}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => {
                    setStatusFilter(tab.value);
                    setPage(1);
                  }}
                  className={cn(
                    "rounded-full border px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer",
                    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 focus-visible:ring-offset-1",
                    isActive
                      ? "border-emerald-600 bg-emerald-600 text-white"
                      : "border-slate-200 bg-white text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                  )}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </CardHeader>

        <CardContent className="pt-5">
          {bookingsQuery.isLoading ? (
            <div className="space-y-3" role="status" aria-busy="true">
              {Array.from({ length: 4 }).map((_, index) => (
                <Skeleton key={index} className="h-14 w-full" />
              ))}
            </div>
          ) : bookingsQuery.isError ? (
            <ErrorState
              title="Could not load bookings"
              message={getErrorMessage(bookingsQuery.error)}
              onRetry={() => {
                void bookingsQuery.refetch();
              }}
            />
          ) : bookings.length === 0 ? (
            <EmptyState
              title={
                statusFilter === "ALL"
                  ? "No bookings yet"
                  : `No ${statusFilter.toLowerCase()} bookings`
              }
              description={
                statusFilter === "ALL"
                  ? "Browse available turfs and book your first match slot."
                  : "Try switching status tabs to view your other bookings."
              }
              action={
                statusFilter === "ALL" ? (
                  <Link href="/turfs">
                    <Button rightIcon={<ArrowRight className="h-4 w-4" />}>
                      Browse Turfs
                    </Button>
                  </Link>
                ) : (
                  <Button
                    variant="outline"
                    onClick={() => {
                      setStatusFilter("ALL");
                      setPage(1);
                    }}
                  >
                    Show All Bookings
                  </Button>
                )
              }
            />
          ) : (
            <>
              <div className="overflow-x-auto">
                <table className="w-full min-w-[700px] text-left text-sm">
                  <thead>
                    <tr className="border-b border-slate-200 text-xs font-semibold uppercase tracking-wider text-slate-500">
                      <th className="pb-3 pr-4">Turf</th>
                      <th className="pb-3 px-4">Date &amp; Slot</th>
                      <th className="pb-3 px-4">Amount</th>
                      <th className="pb-3 px-4">Payment</th>
                      <th className="pb-3 px-4">Status</th>
                      <th className="pb-3 pl-4 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {bookings.map((booking) => {
                      const canCancel =
                        booking.status === "PENDING" ||
                        booking.status === "PAID";
                      const canDelete =
                        booking.status === "PENDING" ||
                        booking.status === "CANCELLED";

                      return (
                        <tr
                          key={booking.id}
                          className="transition-colors hover:bg-slate-50/70"
                        >
                          <td className="py-4 pr-4">
                            <Link
                              href={`/turfs/${booking.turfId}`}
                              className="font-semibold text-slate-900 hover:text-emerald-700"
                            >
                              {booking.turf?.name ?? "Turf Venue"}
                            </Link>
                            {booking.turf?.location ? (
                              <p className="mt-0.5 text-xs text-slate-500">
                                {booking.turf.location}
                              </p>
                            ) : null}
                          </td>
                          <td className="py-4 px-4 whitespace-nowrap">
                            <p className="font-medium text-slate-900">
                              {formatDate(booking.bookingDate)}
                            </p>
                            <p className="mt-0.5 text-xs text-slate-500">
                              {booking.timeSlot}
                            </p>
                          </td>
                          <td className="py-4 px-4 font-semibold text-slate-900 whitespace-nowrap">
                            {formatCurrency(booking.totalAmount)}
                          </td>
                          <td className="py-4 px-4">
                            <StatusBadge value={booking.paymentStatus} />
                          </td>
                          <td className="py-4 px-4">
                            <StatusBadge value={booking.status} />
                          </td>
                          <td className="py-4 pl-4 text-right">
                            <div className="inline-flex items-center justify-end gap-2">
                              {canCancel ? (
                                <Button
                                  variant="outline"
                                  size="sm"
                                  onClick={() =>
                                    setPendingAction({
                                      type: "cancel",
                                      booking,
                                    })
                                  }
                                  leftIcon={<XCircle className="h-3.5 w-3.5 text-rose-600" />}
                                >
                                  Cancel
                                </Button>
                              ) : null}
                              {canDelete ? (
                                <Button
                                  variant="ghost"
                                  size="sm"
                                  onClick={() =>
                                    setPendingAction({
                                      type: "delete",
                                      booking,
                                    })
                                  }
                                  className="text-rose-600 hover:bg-rose-50 hover:text-rose-700"
                                  leftIcon={<Trash2 className="h-3.5 w-3.5" />}
                                >
                                  Delete
                                </Button>
                              ) : null}
                              {!canCancel && !canDelete ? (
                                <span className="text-xs text-slate-400">
                                  &mdash;
                                </span>
                              ) : null}
                            </div>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>

              {meta ? (
                <Pagination
                  page={meta.page}
                  totalPage={meta.totalPage}
                  totalItems={meta.total}
                  onPageChange={(nextPage) => setPage(nextPage)}
                />
              ) : null}
            </>
          )}
        </CardContent>
      </Card>

      <Modal
        isOpen={Boolean(pendingAction)}
        onClose={() => {
          if (!isActionPending) {
            setPendingAction(null);
          }
        }}
        size="sm"
        title={
          pendingAction?.type === "cancel"
            ? "Cancel Booking"
            : "Delete Booking"
        }
        description={
          pendingAction?.type === "cancel"
            ? "This will release the selected time slot so other players can book it."
            : "This booking entry will be permanently removed from your list."
        }
      >
        {pendingAction ? (
          <div className="space-y-5">
            <div className="rounded-lg border border-slate-200 bg-slate-50 p-3.5 text-sm">
              <p className="font-semibold text-slate-900">
                {pendingAction.booking.turf?.name ?? "Turf Venue"}
              </p>
              <p className="mt-1 text-xs text-slate-600">
                {formatDate(pendingAction.booking.bookingDate)} ·{" "}
                {pendingAction.booking.timeSlot} ·{" "}
                {formatCurrency(pendingAction.booking.totalAmount)}
              </p>
            </div>

            <div className="flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
              <Button
                variant="outline"
                disabled={isActionPending}
                onClick={() => setPendingAction(null)}
              >
                Keep Booking
              </Button>
              <Button
                variant="danger"
                isLoading={isActionPending}
                disabled={isActionPending}
                onClick={handleConfirmAction}
              >
                {pendingAction.type === "cancel"
                  ? "Confirm Cancel"
                  : "Confirm Delete"}
              </Button>
            </div>
          </div>
        ) : null}
      </Modal>
    </div>
  );
}
