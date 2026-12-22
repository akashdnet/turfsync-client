"use client";

import Link from "next/link";
import { useQuery } from "@tanstack/react-query";
import {
  ArrowRight,
  Building2,
  CalendarCheck,
  ShieldCheck,
  User as UserIcon,
  Users,
  Wallet,
} from "lucide-react";
import { axiosInstance } from "@/lib/axiosInstance";
import { formatCurrency, formatDate, getErrorMessage } from "@/lib/utils";
import type { AdminDashboardStats, ApiResponse, UserRole } from "@/types";
import { StatCard, StatCardSkeleton } from "@/components/shared/StatCard";
import {
  RevenueChart,
  type RevenueChartDatum,
} from "@/components/dashboard/RevenueChart";
import { StatusBadge } from "@/components/dashboard/StatusBadge";
import { ErrorState } from "@/components/shared/ErrorState";
import { Button } from "@/components/ui/Button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { Skeleton } from "@/components/ui/Skeleton";

const ROLE_META: ReadonlyArray<{
  role: UserRole;
  label: string;
  description: string;
  icon: typeof UserIcon;
}> = [
  {
    role: "PLAYER",
    label: "Players",
    description: "Registered customers booking turf slots",
    icon: UserIcon,
  },
  {
    role: "OWNER",
    label: "Turf Owners",
    description: "Venue hosts managing listings and approvals",
    icon: Building2,
  },
  {
    role: "ADMIN",
    label: "Admins",
    description: "Accounts with full platform control",
    icon: ShieldCheck,
  },
];

export default function AdminDashboardPage() {
  const { data: stats, isLoading, isError, error, refetch } = useQuery({
    queryKey: ["dashboard-stats", "ADMIN"],
    queryFn: async () => {
      const response = await axiosInstance.get<
        ApiResponse<AdminDashboardStats>
      >("/dashboard/stats");
      return response.data.data;
    },
  });

  const roleCountMap = new Map<UserRole, number>();
  for (const item of stats?.usersByRole ?? []) {
    roleCountMap.set(item.role, item.count);
  }

  const chartData: RevenueChartDatum[] = (stats?.revenueByDate ?? []).map(
    (item) => ({
      label: formatDate(item.date),
      revenue: item.revenue,
      bookings: item.count ?? item.bookingsCount,
    })
  );

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div className="space-y-1">
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            Admin Dashboard
          </h1>
          <p className="text-sm text-slate-600">
            Overview of users, listed turfs, bookings, and platform revenue in
            BDT (৳).
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <Link href="/admin/payments">
            <Button variant="outline" size="sm">
              View Payments
            </Button>
          </Link>
          <Link href="/admin/users">
            <Button
              size="sm"
              rightIcon={<ArrowRight className="h-4 w-4" />}
            >
              Manage Users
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
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {Array.from({ length: 3 }).map((_, index) => (
              <StatCardSkeleton key={index} />
            ))}
          </div>
        </div>
      ) : isError ? (
        <ErrorState
          title="Could not load platform stats"
          message={getErrorMessage(error)}
          onRetry={() => {
            void refetch();
          }}
        />
      ) : (
        <>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <StatCard
              title="Total Users"
              value={stats?.totalUsers ?? 0}
              icon={<Users className="h-5 w-5" aria-hidden="true" />}
            />
            <StatCard
              title="Total Turfs"
              value={stats?.totalTurfs ?? 0}
              icon={<Building2 className="h-5 w-5" aria-hidden="true" />}
            />
            <StatCard
              title="Total Bookings"
              value={stats?.totalBookings ?? 0}
              icon={<CalendarCheck className="h-5 w-5" aria-hidden="true" />}
            />
            <StatCard
              title="Platform Revenue"
              value={formatCurrency(stats?.totalRevenue ?? 0)}
              icon={<Wallet className="h-5 w-5" aria-hidden="true" />}
            />
          </div>

          <RevenueChart
            title="Revenue Over Time"
            description="Paid booking revenue grouped by date across the platform."
            data={chartData}
            variant="area"
            emptyTitle="No platform revenue yet"
            emptyDescription="Completed payments will appear in this timeline automatically."
          />

          <Card>
            <CardHeader className="pb-4">
              <CardTitle className="text-lg">Users by Role</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                {ROLE_META.map((entry) => {
                  const Icon = entry.icon;
                  const count = roleCountMap.get(entry.role) ?? 0;

                  return (
                    <div
                      key={entry.role}
                      className="flex items-start justify-between gap-4 rounded-xl border border-slate-200 bg-slate-50/60 p-5"
                    >
                      <div className="space-y-2">
                        <StatusBadge value={entry.role} />
                        <p className="text-2xl font-bold text-slate-900">
                          {count}
                        </p>
                        <p className="text-xs text-slate-600">
                          {entry.description}
                        </p>
                      </div>
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white border border-slate-200 text-emerald-600">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </div>
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>
        </>
      )}
    </div>
  );
}
