"use client";

import { Suspense, useCallback, useMemo } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useQuery } from "@tanstack/react-query";
import { ArrowRight, Building2, MapPin, SearchX } from "lucide-react";
import { axiosInstance } from "@/lib/axiosInstance";
import { cn, getErrorMessage } from "@/lib/utils";
import type { ApiResponse, SportType, Turf, TurfSortOption } from "@/types";
import { Navbar } from "@/components/shared/Navbar";
import { Footer } from "@/components/shared/Footer";
import { EmptyState } from "@/components/shared/EmptyState";
import { ErrorState } from "@/components/shared/ErrorState";
import { Pagination } from "@/components/shared/Pagination";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Skeleton } from "@/components/ui/Skeleton";
import { TurfCard, TurfCardSkeleton } from "@/components/turfs/TurfCard";
import {
  TurfFilterBar,
  type SportFilterValue,
  type TurfFilterState,
} from "@/components/turfs/TurfFilterBar";

const PAGE_LIMIT = 6;

const VALID_SPORTS: ReadonlyArray<SportType> = [
  "FOOTBALL",
  "CRICKET",
  "BADMINTON",
  "TENNIS",
];

const VALID_SORTS: ReadonlyArray<TurfSortOption> = [
  "newest",
  "price_asc",
  "price_desc",
];

const QUICK_SPORT_CHIPS: ReadonlyArray<{ value: SportFilterValue; label: string }> = [
  { value: "ALL", label: "All Sports" },
  { value: "FOOTBALL", label: "Football" },
  { value: "CRICKET", label: "Cricket" },
  { value: "BADMINTON", label: "Badminton" },
  { value: "TENNIS", label: "Tennis" },
];

const QUICK_AREAS = [
  "Banani",
  "Dhanmondi",
  "Gulshan",
  "Uttara",
  "Zindabazar",
  "Ambarkhana",
] as const;

function parseSportParam(raw: string | null): SportFilterValue {
  if (raw && VALID_SPORTS.includes(raw as SportType)) {
    return raw as SportType;
  }
  return "ALL";
}

function parseSortParam(raw: string | null): TurfSortOption {
  if (raw && VALID_SORTS.includes(raw as TurfSortOption)) {
    return raw as TurfSortOption;
  }
  return "newest";
}

function parsePageParam(raw: string | null): number {
  const num = Number(raw);
  if (Number.isInteger(num) && num >= 1) {
    return num;
  }
  return 1;
}

function TurfsListingContent() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const filters = useMemo<TurfFilterState>(
    () => ({
      search: searchParams.get("search") ?? "",
      sportType: parseSportParam(searchParams.get("sportType")),
      location: searchParams.get("location") ?? "",
      sortBy: parseSortParam(searchParams.get("sortBy")),
    }),
    [searchParams]
  );

  const page = useMemo(
    () => parsePageParam(searchParams.get("page")),
    [searchParams]
  );

  const updateUrlParams = useCallback(
    (nextFilters: TurfFilterState, nextPage: number): void => {
      const params = new URLSearchParams();
      if (nextFilters.search) {
        params.set("search", nextFilters.search);
      }
      if (nextFilters.sportType !== "ALL") {
        params.set("sportType", nextFilters.sportType);
      }
      if (nextFilters.location) {
        params.set("location", nextFilters.location);
      }
      if (nextFilters.sortBy !== "newest") {
        params.set("sortBy", nextFilters.sortBy);
      }
      if (nextPage > 1) {
        params.set("page", String(nextPage));
      }

      const queryString = params.toString();
      router.replace(queryString ? `/turfs?${queryString}` : "/turfs", {
        scroll: false,
      });
    },
    [router]
  );

  const handleFilterChange = useCallback(
    (partial: Partial<TurfFilterState>): void => {
      updateUrlParams({ ...filters, ...partial }, 1);
    },
    [filters, updateUrlParams]
  );

  const handleResetFilters = useCallback((): void => {
    updateUrlParams(
      {
        search: "",
        sportType: "ALL",
        location: "",
        sortBy: "newest",
      },
      1
    );
  }, [updateUrlParams]);

  const handlePageChange = useCallback(
    (nextPage: number): void => {
      updateUrlParams(filters, nextPage);
      window.scrollTo({ top: 0, behavior: "smooth" });
    },
    [filters, updateUrlParams]
  );

  const { data, isLoading, isError, error, refetch, isFetching } = useQuery({
    queryKey: [
      "turfs",
      filters.search,
      filters.sportType,
      filters.location,
      filters.sortBy,
      page,
    ],
    queryFn: async () => {
      const params: Record<string, string | number> = {
        page,
        limit: PAGE_LIMIT,
        sortBy: filters.sortBy,
      };
      if (filters.search) {
        params.search = filters.search;
      }
      if (filters.sportType !== "ALL") {
        params.sportType = filters.sportType;
      }
      if (filters.location) {
        params.location = filters.location;
      }

      const response = await axiosInstance.get<ApiResponse<Turf[]>>("/turfs", {
        params,
      });
      return response.data;
    },
  });

  const turfs = data?.data ?? [];
  const meta = data?.meta;

  return (
    <div className="flex flex-1 flex-col">
      {/* Dark Banner Header */}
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
        <div className="relative mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl space-y-3">
              <Badge
                variant="slate"
                className="border-emerald-500/40 bg-emerald-500/15 text-emerald-300"
              >
                Explore Venues
              </Badge>
              <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
                Find Your Next Pitch
              </h1>
              <p className="text-sm text-slate-300 sm:text-base">
                Filter verified football, cricket, badminton, and tennis grounds
                by area, sport, or hourly BDT rate.
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              {QUICK_SPORT_CHIPS.map((chip) => {
                const isActive = filters.sportType === chip.value;
                return (
                  <button
                    key={chip.value}
                    type="button"
                    onClick={() =>
                      handleFilterChange({ sportType: chip.value })
                    }
                    className={cn(
                      "rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer",
                      "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500",
                      isActive
                        ? "border-emerald-500 bg-emerald-600 text-white"
                        : "border-slate-700 bg-slate-800/80 text-slate-200 hover:border-emerald-500 hover:text-emerald-300"
                    )}
                  >
                    {chip.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto w-full max-w-7xl flex-1 space-y-8 px-4 py-8 sm:px-6 lg:px-8">
        <div className="space-y-4">
          <TurfFilterBar
            filters={filters}
            onChange={handleFilterChange}
            onReset={handleResetFilters}
          />

          {!isLoading && !isError && meta ? (
            <div className="flex flex-wrap items-center justify-between gap-2 text-sm text-slate-600">
              <p>
                Showing{" "}
                <span className="font-semibold text-slate-900">
                  {turfs.length}
                </span>{" "}
                of{" "}
                <span className="font-semibold text-slate-900">
                  {meta.total}
                </span>{" "}
                {meta.total === 1 ? "venue" : "venues"}
                {isFetching ? (
                  <span className="ml-2 text-xs text-slate-400">
                    Refreshing...
                  </span>
                ) : null}
              </p>
            </div>
          ) : null}
        </div>

        {isLoading ? (
          <div
            role="status"
            aria-busy="true"
            aria-label="Loading turfs"
            className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
          >
            {Array.from({ length: PAGE_LIMIT }).map((_, index) => (
              <TurfCardSkeleton key={index} />
            ))}
          </div>
        ) : isError ? (
          <ErrorState
            title="Could not load turfs"
            message={getErrorMessage(
              error,
              "Please check your connection and try again."
            )}
            onRetry={() => {
              void refetch();
            }}
          />
        ) : turfs.length === 0 ? (
          <EmptyState
            icon={<SearchX className="h-6 w-6" aria-hidden="true" />}
            title="No turfs matched your filters"
            description="Try broadening your search, choosing another area, or switching back to all sports."
            action={
              <Button variant="outline" onClick={handleResetFilters}>
                Reset Filters
              </Button>
            }
          />
        ) : (
          <>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {turfs.map((turf) => (
                <TurfCard key={turf.id} turf={turf} />
              ))}
            </div>

            {meta ? (
              <Pagination
                page={meta.page}
                totalPage={meta.totalPage}
                totalItems={meta.total}
                onPageChange={handlePageChange}
              />
            ) : null}
          </>
        )}

        {/* Popular Areas Quick Jump */}
        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-base font-bold text-slate-900">
                Jump by Area
              </h2>
              <p className="mt-0.5 text-xs text-slate-500">
                Quickly browse venues in popular neighborhoods.
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              {QUICK_AREAS.map((area) => {
                const isSelected =
                  filters.location.toLowerCase() === area.toLowerCase();
                return (
                  <button
                    key={area}
                    type="button"
                    onClick={() => handleFilterChange({ location: area })}
                    className={cn(
                      "inline-flex items-center gap-1 rounded-full border px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer",
                      isSelected
                        ? "border-emerald-600 bg-emerald-50 text-emerald-800"
                        : "border-slate-200 bg-slate-50 text-slate-700 hover:border-emerald-300 hover:bg-emerald-50/50"
                    )}
                  >
                    <MapPin className="h-3 w-3 text-emerald-600" aria-hidden="true" />
                    {area}
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {/* Host CTA Banner */}
        <section className="overflow-hidden rounded-2xl bg-slate-900 p-7 text-white sm:p-10">
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
            <div className="flex items-start gap-4">
              <div className="hidden h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-emerald-500/15 text-emerald-400 sm:flex">
                <Building2 className="h-6 w-6" aria-hidden="true" />
              </div>
              <div className="space-y-1.5">
                <h2 className="text-xl font-bold sm:text-2xl">
                  Own a sports turf or planning a tournament?
                </h2>
                <p className="max-w-xl text-sm text-slate-300">
                  List your ground to accept online BDT bookings, or reach out
                  to our team for custom event scheduling.
                </p>
              </div>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <Link href="/signup">
                <Button rightIcon={<ArrowRight className="h-4 w-4" />}>
                  List Your Turf
                </Button>
              </Link>
              <Link href="/contact">
                <Button
                  variant="outline"
                  className="border-slate-600 bg-slate-800 text-white hover:bg-slate-700 hover:text-white"
                >
                  Contact Us
                </Button>
              </Link>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

function TurfsListingFallback() {
  return (
    <div className="mx-auto w-full max-w-7xl space-y-6 px-4 py-10 sm:px-6 lg:px-8">
      <Skeleton className="h-36 w-full rounded-2xl" />
      <Skeleton className="h-24 w-full rounded-xl" />
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: PAGE_LIMIT }).map((_, index) => (
          <TurfCardSkeleton key={index} />
        ))}
      </div>
    </div>
  );
}

export default function TurfsPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex flex-1 flex-col">
        <Suspense fallback={<TurfsListingFallback />}>
          <TurfsListingContent />
        </Suspense>
      </main>
      <Footer />
    </div>
  );
}
