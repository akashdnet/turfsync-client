"use client";

import { Suspense, useCallback, useMemo } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { useQuery } from "@tanstack/react-query";
import { SearchX } from "lucide-react";
import { axiosInstance } from "@/lib/axiosInstance";
import { getErrorMessage } from "@/lib/utils";
import type { ApiResponse, SportType, Turf, TurfSortOption } from "@/types";
import { Navbar } from "@/components/shared/Navbar";
import { Footer } from "@/components/shared/Footer";
import { EmptyState } from "@/components/shared/EmptyState";
import { ErrorState } from "@/components/shared/ErrorState";
import { Pagination } from "@/components/shared/Pagination";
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
    <div className="space-y-6">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div className="space-y-1">
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            Browse Turfs
          </h1>
          <p className="text-sm text-slate-600">
            Search verified football, cricket, badminton, and tennis grounds and
            reserve your preferred hour.
          </p>
        </div>

        {!isLoading && !isError && meta ? (
          <p className="text-sm text-slate-600">
            Showing{" "}
            <span className="font-semibold text-slate-900">{turfs.length}</span>{" "}
            of{" "}
            <span className="font-semibold text-slate-900">{meta.total}</span>{" "}
            {meta.total === 1 ? "venue" : "venues"}
            {isFetching ? (
              <span className="ml-2 text-xs text-slate-400">Refreshing...</span>
            ) : null}
          </p>
        ) : null}
      </div>

      <TurfFilterBar
        filters={filters}
        onChange={handleFilterChange}
        onReset={handleResetFilters}
      />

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
          message={getErrorMessage(error, "Please check your connection and try again.")}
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
    </div>
  );
}

function TurfsListingFallback() {
  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <Skeleton className="h-8 w-48" />
        <Skeleton className="h-4 w-80 max-w-full" />
      </div>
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
      <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-10 sm:px-6 lg:px-8">
        <Suspense fallback={<TurfsListingFallback />}>
          <TurfsListingContent />
        </Suspense>
      </main>
      <Footer />
    </div>
  );
}
