"use client";

import Link from "next/link";
import { useQuery } from "@tanstack/react-query";
import {
  ArrowRight,
  Building2,
  CalendarCheck,
  Clock,
  Wallet,
} from "lucide-react";
import { axiosInstance } from "@/lib/axiosInstance";
import { formatCurrency, getErrorMessage } from "@/lib/utils";
import type { ApiResponse, OwnerDashboardStats } from "@/types";
import { StatCard, StatCardSkeleton } from "@/components/shared/StatCard";
import {
  RevenueChart,
  type RevenueChartDatum,
} from "@/components/dashboard/RevenueChart";
import { ErrorState } from "@/components/shared/ErrorState";
import { Button } from "@/components/ui/Button";
import { Skeleton } from "@/components/ui/Skeleton";

export default function OwnerDashboardPage() {
  const { data: stats, isLoading, isError, error, refetch } = useQuery({
    queryKey: ["dashboard-stats", "OWNER"],
    queryFn: async () => {
      const response = await axiosInstance.get<
        ApiResponse<OwnerDashboardStats>
      >("/dashboard/stats");
      return response.data.data;
    },
  });

  const chartData: RevenueChartDatum[] = (stats?.revenueByTurf ?? []).map(
    (item) => ({
      label: item.turfName,
      revenue: item.revenue,
      bookings: item.bookings ?? item.bookingsCount ?? 0,
    })
  );

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div className="space-y-1">
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            Owner Dashboard
          </h1>
          <p className="text-sm text-slate-600">
            Monitor venue performance, pending booking requests, and revenue in
            BDT (৳).
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <Link href="/owner/bookings">
            <Button variant="outline" size="sm">
              Review Bookings
            </Button>
          </Link>
          <Link href="/owner/turfs">
            <Button
              size="sm"
              rightIcon={<ArrowRight className="h-4 w-4" />}
            >
              Manage Turfs
            </Button>
          </Link>
        </div>
      </div>

      {isLoading ? (
        <div className="space-y-6">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {Array.from({ length: 4 }).map((_, index) => (
              <StatCardSkeleton key={index} />
            ))}
          </div>
          <Skeleton className="h-96 w-full rounded-xl" />
        </div>
      ) : isError ? (
        <ErrorState
          title="Could not load owner stats"
          message={getErrorMessage(error)}
          onRetry={() => {
            void refetch();
          }}
        />
      ) : (
        <>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <StatCard
              title="My Turfs"
              value={stats?.totalTurfs ?? 0}
              icon={<Building2 className="h-5 w-5" aria-hidden="true" />}
            />
            <StatCard
              title="Total Bookings"
              value={stats?.totalBookings ?? 0}
              icon={<CalendarCheck className="h-5 w-5" aria-hidden="true" />}
            />
            <StatCard
              title="Pending Approvals"
              value={stats?.pendingApprovals ?? 0}
              icon={<Clock className="h-5 w-5" aria-hidden="true" />}
            />
            <StatCard
              title="Total Revenue"
              value={formatCurrency(stats?.totalRevenue ?? 0)}
              icon={<Wallet className="h-5 w-5" aria-hidden="true" />}
            />
          </div>

          <RevenueChart
            title="Revenue by Turf"
            description="Earnings generated across each of your listed venues."
            data={chartData}
            variant="bar"
            emptyTitle="No turf revenue yet"
            emptyDescription="Once players complete bookings at your turfs, earnings will appear here."
          />
        </>
      )}
    </div>
  );
}
