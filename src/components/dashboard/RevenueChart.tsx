"use client";

import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { BarChart3 } from "lucide-react";
import { formatCurrency } from "@/lib/utils";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { EmptyState } from "@/components/shared/EmptyState";

export interface RevenueChartDatum {
  label: string;
  revenue: number;
  bookings?: number;
}

export interface RevenueChartProps {
  title: string;
  description?: string;
  data: RevenueChartDatum[];
  variant?: "bar" | "area";
  emptyTitle?: string;
  emptyDescription?: string;
}

interface CustomTooltipPayloadItem {
  value?: number;
  payload?: RevenueChartDatum;
}

interface CustomTooltipProps {
  active?: boolean;
  payload?: CustomTooltipPayloadItem[];
  label?: string;
}

function RevenueTooltip({ active, payload, label }: CustomTooltipProps) {
  if (!active || !payload || payload.length === 0) {
    return null;
  }

  const entry = payload[0];
  const revenue = typeof entry?.value === "number" ? entry.value : 0;
  const bookings = entry?.payload?.bookings;

  return (
    <div className="rounded-lg border border-slate-200 bg-white px-3.5 py-2.5 shadow-lg">
      <p className="text-xs font-semibold text-slate-900">{label}</p>
      <p className="mt-1 text-sm font-bold text-emerald-700">
        {formatCurrency(revenue)}
      </p>
      {typeof bookings === "number" ? (
        <p className="mt-0.5 text-xs text-slate-500">
          {bookings} {bookings === 1 ? "booking" : "bookings"}
        </p>
      ) : null}
    </div>
  );
}

function truncateLabel(label: string): string {
  return label.length > 16 ? `${label.slice(0, 14)}…` : label;
}

export function RevenueChart({
  title,
  description,
  data,
  variant = "bar",
  emptyTitle = "No revenue data yet",
  emptyDescription = "Confirmed bookings will appear in this chart automatically.",
}: RevenueChartProps) {
  return (
    <Card>
      <CardHeader className="pb-4">
        <CardTitle className="text-lg">{title}</CardTitle>
        {description ? (
          <p className="text-sm text-slate-600">{description}</p>
        ) : null}
      </CardHeader>
      <CardContent>
        {data.length === 0 ? (
          <EmptyState
            icon={<BarChart3 className="h-6 w-6" aria-hidden="true" />}
            title={emptyTitle}
            description={emptyDescription}
            className="border-slate-200 bg-slate-50/50 py-10"
          />
        ) : (
          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              {variant === "area" ? (
                <AreaChart
                  data={data}
                  margin={{ top: 10, right: 16, left: 0, bottom: 8 }}
                >
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                  <XAxis
                    dataKey="label"
                    tickFormatter={truncateLabel}
                    tick={{ fontSize: 12, fill: "#475569" }}
                    axisLine={{ stroke: "#cbd5e1" }}
                    tickLine={false}
                  />
                  <YAxis
                    tickFormatter={(value: number) => `৳${value.toLocaleString("en-BD")}`}
                    tick={{ fontSize: 12, fill: "#475569" }}
                    axisLine={false}
                    tickLine={false}
                    width={72}
                  />
                  <Tooltip content={<RevenueTooltip />} />
                  <Area
                    type="monotone"
                    dataKey="revenue"
                    stroke="#059669"
                    strokeWidth={2.5}
                    fill="#d1fae5"
                    fillOpacity={0.75}
                  />
                </AreaChart>
              ) : (
                <BarChart
                  data={data}
                  margin={{ top: 10, right: 16, left: 0, bottom: 8 }}
                >
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
                  <XAxis
                    dataKey="label"
                    tickFormatter={truncateLabel}
                    tick={{ fontSize: 12, fill: "#475569" }}
                    axisLine={{ stroke: "#cbd5e1" }}
                    tickLine={false}
                  />
                  <YAxis
                    tickFormatter={(value: number) => `৳${value.toLocaleString("en-BD")}`}
                    tick={{ fontSize: 12, fill: "#475569" }}
                    axisLine={false}
                    tickLine={false}
                    width={72}
                  />
                  <Tooltip
                    content={<RevenueTooltip />}
                    cursor={{ fill: "#ecfdf5" }}
                  />
                  <Bar
                    dataKey="revenue"
                    fill="#059669"
                    radius={[6, 6, 0, 0]}
                    maxBarSize={56}
                  />
                </BarChart>
              )}
            </ResponsiveContainer>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
