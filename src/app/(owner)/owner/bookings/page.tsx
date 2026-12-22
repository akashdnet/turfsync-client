"use client";

import { useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Check, CheckCheck, XCircle } from "lucide-react";
import { toast } from "sonner";
import { axiosInstance } from "@/lib/axiosInstance";
import { cn, formatCurrency, formatDate, getErrorMessage } from "@/lib/utils";
import type { ApiResponse, Booking, BookingStatus } from "@/types";
import { StatusBadge } from "@/components/dashboard/StatusBadge";
import { EmptyState } from "@/components/shared/EmptyState";
import { ErrorState } from "@/components/shared/ErrorState";
import { Pagination } from "@/components/shared/Pagination";
import { Button } from "@/components/ui/Button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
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

const PAGE_LIMIT = 8;

interface StatusUpdateVariables {
  bookingId: string;
  status: Extract<BookingStatus, "APPROVED" | "COMPLETED" | "CANCELLED">;
}

export default function OwnerBookingsPage() {
  const queryClient = useQueryClient();
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("ALL");
  const [page, setPage] = useState(1);
  const [updatingId, setUpdatingId] = useState<string | null>(null);

  const { data, isLoading, isError, error, refetch } = useQuery({
    queryKey: ["owner-bookings", statusFilter, page],
    queryFn: async () => {
      const params: Record<string, string | number> = {
        page,
        limit: PAGE_LIMIT,
      };
      if (statusFilter !== "ALL") {
        params.status = statusFilter;
      }
      const response = await axiosInstance.get<ApiResponse<Booking[]>>(
        "/bookings/owner",
        { params }
      );
      return response.data;
    },
  });

  const statusMutation = useMutation({
    mutationFn: async ({ bookingId, status }: StatusUpdateVariables) => {
      setUpdatingId(bookingId);
      const response = await axiosInstance.patch<ApiResponse<Booking>>(
        `/bookings/${bookingId}/status`,
        { status }
      );
      return response.data;
    },
    onSuccess: (_data, variables) => {
      const labels: Record<StatusUpdateVariables["status"], string> = {
        APPROVED: "Booking approved.",
        COMPLETED: "Booking marked as completed.",
        CANCELLED: "Booking cancelled.",
      };
      toast.success(labels[variables.status]);
      void queryClient.invalidateQueries({ queryKey: ["owner-bookings"] });
      void queryClient.invalidateQueries({ queryKey: ["dashboard-stats"] });
      void queryClient.invalidateQueries({ queryKey: ["turf-slots"] });
    },
    onError: (mutationError: unknown) => {
      toast.error(
        getErrorMessage(mutationError, "Could not update booking status.")
      );
    },
    onSettled: () => {
      setUpdatingId(null);
    },
  });

  const bookings = data?.data ?? [];
  const meta = data?.meta;

  return (
    <div className="space-y-6">
      <div className="space-y-1">
        <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
          Incoming Bookings
        </h1>
        <p className="text-sm text-slate-600">
          Review paid reservations, approve match slots, and mark completed
          games.
        </p>
      </div>

      <Card>
        <CardHeader className="space-y-4 border-b border-slate-100 pb-4">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <CardTitle className="text-lg">Booking Queue</CardTitle>
            {meta ? (
              <span className="text-xs font-medium text-slate-500">
                {meta.total} {meta.total === 1 ? "booking" : "bookings"}
              </span>
            ) : null}
          </div>

          <div
            role="tablist"
            aria-label="Filter incoming bookings by status"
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
          {isLoading ? (
            <div className="space-y-3" role="status" aria-busy="true">
              {Array.from({ length: 4 }).map((_, index) => (
                <Skeleton key={index} className="h-14 w-full" />
              ))}
            </div>
          ) : isError ? (
            <ErrorState
              title="Could not load incoming bookings"
              message={getErrorMessage(error)}
              onRetry={() => {
                void refetch();
              }}
            />
          ) : bookings.length === 0 ? (
            <EmptyState
              title={
                statusFilter === "ALL"
                  ? "No incoming bookings yet"
                  : `No ${statusFilter.toLowerCase()} bookings`
              }
              description={
                statusFilter === "ALL"
                  ? "When players book your turfs, their requests will appear here."
                  : "Try switching status tabs to see other reservations."
              }
              action={
                statusFilter !== "ALL" ? (
                  <Button
                    variant="outline"
                    onClick={() => {
                      setStatusFilter("ALL");
                      setPage(1);
                    }}
                  >
                    Show All Bookings
                  </Button>
                ) : undefined
              }
            />
          ) : (
            <>
              <div className="overflow-x-auto">
                <table className="w-full min-w-[780px] text-left text-sm">
                  <thead>
                    <tr className="border-b border-slate-200 text-xs font-semibold uppercase tracking-wider text-slate-500">
                      <th className="pb-3 pr-4">Player</th>
                      <th className="pb-3 px-4">Turf</th>
                      <th className="pb-3 px-4">Date &amp; Slot</th>
                      <th className="pb-3 px-4">Amount</th>
                      <th className="pb-3 px-4">Payment</th>
                      <th className="pb-3 px-4">Status</th>
                      <th className="pb-3 pl-4 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {bookings.map((booking) => {
                      const playerInfo = booking.player ?? booking.user;
                      const isRowBusy =
                        statusMutation.isPending && updatingId === booking.id;

                      return (
                        <tr
                          key={booking.id}
                          className="transition-colors hover:bg-slate-50/70"
                        >
                          <td className="py-4 pr-4">
                            <p className="font-semibold text-slate-900">
                              {playerInfo?.name ?? "Player"}
                            </p>
                            {playerInfo?.email ? (
                              <p className="mt-0.5 text-xs text-slate-500">
                                {playerInfo.email}
                              </p>
                            ) : null}
                          </td>
                          <td className="py-4 px-4">
                            <p className="font-medium text-slate-900">
                              {booking.turf?.name ?? "Turf Venue"}
                            </p>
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
                              {booking.status === "PAID" ? (
                                <>
                                  <Button
                                    size="sm"
                                    disabled={statusMutation.isPending}
                                    isLoading={isRowBusy}
                                    onClick={() =>
                                      statusMutation.mutate({
                                        bookingId: booking.id,
                                        status: "APPROVED",
                                      })
                                    }
                                    leftIcon={<Check className="h-3.5 w-3.5" />}
                                  >
                                    Approve
                                  </Button>
                                  <Button
                                    variant="outline"
                                    size="sm"
                                    disabled={statusMutation.isPending}
                                    onClick={() =>
                                      statusMutation.mutate({
                                        bookingId: booking.id,
                                        status: "CANCELLED",
                                      })
                                    }
                                    className="text-rose-600 hover:bg-rose-50 hover:text-rose-700"
                                    leftIcon={<XCircle className="h-3.5 w-3.5" />}
                                  >
                                    Cancel
                                  </Button>
                                </>
                              ) : booking.status === "APPROVED" ? (
                                <>
                                  <Button
                                    variant="secondary"
                                    size="sm"
                                    disabled={statusMutation.isPending}
                                    isLoading={isRowBusy}
                                    onClick={() =>
                                      statusMutation.mutate({
                                        bookingId: booking.id,
                                        status: "COMPLETED",
                                      })
                                    }
                                    leftIcon={
                                      <CheckCheck className="h-3.5 w-3.5" />
                                    }
                                  >
                                    Mark Completed
                                  </Button>
                                  <Button
                                    variant="outline"
                                    size="sm"
                                    disabled={statusMutation.isPending}
                                    onClick={() =>
                                      statusMutation.mutate({
                                        bookingId: booking.id,
                                        status: "CANCELLED",
                                      })
                                    }
                                    className="text-rose-600 hover:bg-rose-50 hover:text-rose-700"
                                    leftIcon={<XCircle className="h-3.5 w-3.5" />}
                                  >
                                    Cancel
                                  </Button>
                                </>
                              ) : (
                                <span className="text-xs text-slate-400">
                                  &mdash;
                                </span>
                              )}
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
    </div>
  );
}
