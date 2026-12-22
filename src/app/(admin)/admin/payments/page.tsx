"use client";

import { useEffect, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Copy, CreditCard, RotateCcw, Search, Wallet } from "lucide-react";
import { toast } from "sonner";
import { axiosInstance } from "@/lib/axiosInstance";
import { formatCurrency, formatDate, getErrorMessage } from "@/lib/utils";
import type {
  AdminPaymentsResponse,
  ApiResponse,
  PaymentStatus,
} from "@/types";
import { StatusBadge } from "@/components/dashboard/StatusBadge";
import { EmptyState } from "@/components/shared/EmptyState";
import { ErrorState } from "@/components/shared/ErrorState";
import { Pagination } from "@/components/shared/Pagination";
import { StatCard, StatCardSkeleton } from "@/components/shared/StatCard";
import { Button } from "@/components/ui/Button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { Input } from "@/components/ui/Input";
import { Skeleton } from "@/components/ui/Skeleton";

type PaymentFilter = "ALL" | PaymentStatus;

const PAGE_LIMIT = 8;

function truncateSessionId(sessionId: string): string {
  if (sessionId.length <= 18) {
    return sessionId;
  }
  return `${sessionId.slice(0, 10)}…${sessionId.slice(-6)}`;
}

export default function AdminPaymentsPage() {
  const [searchDraft, setSearchDraft] = useState("");
  const [search, setSearch] = useState("");
  const [paymentStatus, setPaymentStatus] = useState<PaymentFilter>("ALL");
  const [page, setPage] = useState(1);

  useEffect(() => {
    const trimmed = searchDraft.trim();
    if (trimmed === search) {
      return;
    }

    const timer = window.setTimeout(() => {
      setSearch(trimmed);
      setPage(1);
    }, 350);

    return () => window.clearTimeout(timer);
  }, [searchDraft, search]);

  const { data, isLoading, isError, error, refetch } = useQuery({
    queryKey: ["admin-payments", search, paymentStatus, page],
    queryFn: async () => {
      const params: Record<string, string | number> = {
        page,
        limit: PAGE_LIMIT,
      };
      if (search) {
        params.search = search;
      }
      if (paymentStatus !== "ALL") {
        params.paymentStatus = paymentStatus;
      }

      const response = await axiosInstance.get<
        ApiResponse<AdminPaymentsResponse>
      >("/dashboard/payments", { params });
      return response.data;
    },
  });

  const handleCopySessionId = async (sessionId: string): Promise<void> => {
    try {
      await navigator.clipboard.writeText(sessionId);
      toast.success("Session ID copied.");
    } catch {
      toast.error("Could not copy session ID.");
    }
  };

  const handleResetFilters = (): void => {
    setSearchDraft("");
    setSearch("");
    setPaymentStatus("ALL");
    setPage(1);
  };

  const hasFilters = search.length > 0 || paymentStatus !== "ALL";
  const summary = data?.data?.summary;
  const payments = data?.data?.payments ?? [];
  const meta = data?.meta;

  return (
    <div className="space-y-6">
      <div className="space-y-1">
        <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
          Payments Ledger
        </h1>
        <p className="text-sm text-slate-600">
          Review every Stripe checkout transaction, payment status, and booking
          amount across TurfSync.
        </p>
      </div>

      {isLoading ? (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <StatCardSkeleton />
          <StatCardSkeleton />
        </div>
      ) : !isError ? (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <StatCard
            title="Total Paid Revenue"
            value={formatCurrency(summary?.totalPaidAmount ?? 0)}
            icon={<Wallet className="h-5 w-5" aria-hidden="true" />}
          />
          <StatCard
            title="Total Transactions"
            value={summary?.totalTransactions ?? 0}
            icon={<CreditCard className="h-5 w-5" aria-hidden="true" />}
          />
        </div>
      ) : null}

      <section
        aria-label="Filter payments"
        className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5"
      >
        <div className="grid grid-cols-1 gap-3 md:grid-cols-12">
          <div className="md:col-span-7">
            <Input
              label="Search Payments"
              type="search"
              value={searchDraft}
              onChange={(event) => setSearchDraft(event.target.value)}
              placeholder="Search by player, turf, or session ID..."
              leftIcon={<Search className="h-4 w-4" />}
            />
          </div>

          <div className="space-y-1.5 md:col-span-4">
            <label
              htmlFor="admin-payment-status-filter"
              className="block text-sm font-medium text-slate-700"
            >
              Payment Status
            </label>
            <select
              id="admin-payment-status-filter"
              value={paymentStatus}
              onChange={(event) => {
                setPaymentStatus(event.target.value as PaymentFilter);
                setPage(1);
              }}
              className="h-10 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-900 focus:border-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-600/20"
            >
              <option value="ALL">All Statuses</option>
              <option value="PAID">Paid</option>
              <option value="UNPAID">Unpaid</option>
              <option value="FAILED">Failed</option>
            </select>
          </div>

          <div className="flex items-end md:col-span-1">
            <Button
              variant="outline"
              onClick={handleResetFilters}
              disabled={!hasFilters}
              className="w-full"
              aria-label="Reset filters"
              title="Reset filters"
              leftIcon={<RotateCcw className="h-4 w-4" />}
            >
              <span className="md:sr-only">Reset</span>
            </Button>
          </div>
        </div>
      </section>

      <Card>
        <CardHeader className="border-b border-slate-100 pb-4">
          <div className="flex items-center justify-between">
            <CardTitle className="text-lg">Transactions</CardTitle>
            {meta ? (
              <span className="text-xs font-medium text-slate-500">
                {meta.total} {meta.total === 1 ? "record" : "records"}
              </span>
            ) : null}
          </div>
        </CardHeader>

        <CardContent className="pt-5">
          {isLoading ? (
            <div className="space-y-3" role="status" aria-busy="true">
              {Array.from({ length: 5 }).map((_, index) => (
                <Skeleton key={index} className="h-14 w-full" />
              ))}
            </div>
          ) : isError ? (
            <ErrorState
              title="Could not load payments ledger"
              message={getErrorMessage(error)}
              onRetry={() => {
                void refetch();
              }}
            />
          ) : payments.length === 0 ? (
            <EmptyState
              icon={<CreditCard className="h-6 w-6" aria-hidden="true" />}
              title="No payment records found"
              description="Try adjusting your search query or payment status filter."
              action={
                hasFilters ? (
                  <Button variant="outline" onClick={handleResetFilters}>
                    Reset Filters
                  </Button>
                ) : undefined
              }
            />
          ) : (
            <>
              <div className="overflow-x-auto">
                <table className="w-full min-w-[860px] text-left text-sm">
                  <thead>
                    <tr className="border-b border-slate-200 text-xs font-semibold uppercase tracking-wider text-slate-500">
                      <th className="pb-3 pr-4">Stripe Session</th>
                      <th className="pb-3 px-4">Player</th>
                      <th className="pb-3 px-4">Turf</th>
                      <th className="pb-3 px-4">Amount</th>
                      <th className="pb-3 px-4">Payment</th>
                      <th className="pb-3 px-4">Booking</th>
                      <th className="pb-3 pl-4">Date</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {payments.map((payment) => (
                      <tr
                        key={payment.id}
                        className="transition-colors hover:bg-slate-50/70"
                      >
                        <td className="py-4 pr-4 whitespace-nowrap">
                          {payment.stripeSessionId ? (
                            <div className="inline-flex items-center gap-1.5">
                              <code
                                className="rounded bg-slate-100 px-2 py-0.5 font-mono text-xs text-slate-700"
                                title={payment.stripeSessionId}
                              >
                                {truncateSessionId(payment.stripeSessionId)}
                              </code>
                              <button
                                type="button"
                                onClick={() => {
                                  void handleCopySessionId(
                                    payment.stripeSessionId ?? ""
                                  );
                                }}
                                aria-label="Copy Stripe session ID"
                                title="Copy session ID"
                                className="rounded p-1 text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 cursor-pointer"
                              >
                                <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                              </button>
                            </div>
                          ) : (
                            <span className="text-xs text-slate-400">&mdash;</span>
                          )}
                        </td>
                        <td className="py-4 px-4">
                          <p className="font-semibold text-slate-900">
                            {payment.player.name}
                          </p>
                          <p className="mt-0.5 text-xs text-slate-500">
                            {payment.player.email}
                          </p>
                        </td>
                        <td className="py-4 px-4">
                          <p className="font-medium text-slate-900">
                            {payment.turf.name}
                          </p>
                          <p className="mt-0.5 text-xs text-slate-500">
                            {payment.turf.sportType}
                          </p>
                        </td>
                        <td className="py-4 px-4 font-semibold text-slate-900 whitespace-nowrap">
                          {formatCurrency(payment.totalAmount)}
                        </td>
                        <td className="py-4 px-4">
                          <StatusBadge value={payment.paymentStatus} />
                        </td>
                        <td className="py-4 px-4">
                          <StatusBadge value={payment.status} />
                        </td>
                        <td className="py-4 pl-4 text-xs text-slate-600 whitespace-nowrap">
                          <p className="font-medium text-slate-900">
                            {formatDate(payment.bookingDate)}
                          </p>
                          <p className="mt-0.5 text-slate-500">
                            {payment.timeSlot}
                          </p>
                        </td>
                      </tr>
                    ))}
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
