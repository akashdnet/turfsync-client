"use client";

import { useEffect, useState } from "react";
import { MapPin, RotateCcw, Search } from "lucide-react";
import type { SportType, TurfSortOption } from "@/types";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";

export type SportFilterValue = "ALL" | SportType;

export interface TurfFilterState {
  search: string;
  sportType: SportFilterValue;
  location: string;
  sortBy: TurfSortOption;
}

export interface TurfFilterBarProps {
  filters: TurfFilterState;
  onChange: (next: Partial<TurfFilterState>) => void;
  onReset: () => void;
}

const SPORT_OPTIONS: ReadonlyArray<{ value: SportFilterValue; label: string }> = [
  { value: "ALL", label: "All Sports" },
  { value: "FOOTBALL", label: "Football" },
  { value: "CRICKET", label: "Cricket" },
  { value: "BADMINTON", label: "Badminton" },
  { value: "TENNIS", label: "Tennis" },
];

const SORT_OPTIONS: ReadonlyArray<{ value: TurfSortOption; label: string }> = [
  { value: "newest", label: "Newest First" },
  { value: "price_asc", label: "Price: Low to High" },
  { value: "price_desc", label: "Price: High to Low" },
];

export function TurfFilterBar({
  filters,
  onChange,
  onReset,
}: TurfFilterBarProps) {
  const [searchDraft, setSearchDraft] = useState(filters.search);
  const [locationDraft, setLocationDraft] = useState(filters.location);
  const [prevSearch, setPrevSearch] = useState(filters.search);
  const [prevLocation, setPrevLocation] = useState(filters.location);

  // Keep draft inputs in sync when URL/filters change externally (e.g. Reset or back button).
  if (filters.search !== prevSearch) {
    setPrevSearch(filters.search);
    setSearchDraft(filters.search);
  }
  if (filters.location !== prevLocation) {
    setPrevLocation(filters.location);
    setLocationDraft(filters.location);
  }

  useEffect(() => {
    const trimmed = searchDraft.trim();
    if (trimmed === filters.search) {
      return;
    }

    const timer = window.setTimeout(() => {
      onChange({ search: trimmed });
    }, 350);

    return () => window.clearTimeout(timer);
  }, [searchDraft, filters.search, onChange]);

  useEffect(() => {
    const trimmed = locationDraft.trim();
    if (trimmed === filters.location) {
      return;
    }

    const timer = window.setTimeout(() => {
      onChange({ location: trimmed });
    }, 350);

    return () => window.clearTimeout(timer);
  }, [locationDraft, filters.location, onChange]);

  const hasActiveFilters =
    filters.search.length > 0 ||
    filters.sportType !== "ALL" ||
    filters.location.length > 0 ||
    filters.sortBy !== "newest";

  const handleReset = (): void => {
    setSearchDraft("");
    setLocationDraft("");
    onReset();
  };

  return (
    <section
      aria-label="Filter turfs"
      className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5"
    >
      <div className="grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <Input
            label="Search Turf"
            type="search"
            value={searchDraft}
            onChange={(event) => setSearchDraft(event.target.value)}
            placeholder="Search by turf name..."
            leftIcon={<Search className="h-4 w-4" />}
          />
        </div>

        <div className="lg:col-span-3">
          <Input
            label="Location"
            type="text"
            value={locationDraft}
            onChange={(event) => setLocationDraft(event.target.value)}
            placeholder="Area or city (e.g. Banani)"
            leftIcon={<MapPin className="h-4 w-4" />}
          />
        </div>

        <div className="space-y-1.5 lg:col-span-2">
          <label
            htmlFor="turf-sport-filter"
            className="block text-sm font-medium text-slate-700"
          >
            Sport
          </label>
          <select
            id="turf-sport-filter"
            value={filters.sportType}
            onChange={(event) =>
              onChange({ sportType: event.target.value as SportFilterValue })
            }
            className="h-10 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-900 transition-colors focus:border-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-600/20"
          >
            {SPORT_OPTIONS.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>

        <div className="space-y-1.5 lg:col-span-2">
          <label
            htmlFor="turf-sort-filter"
            className="block text-sm font-medium text-slate-700"
          >
            Sort By
          </label>
          <select
            id="turf-sort-filter"
            value={filters.sortBy}
            onChange={(event) =>
              onChange({ sortBy: event.target.value as TurfSortOption })
            }
            className="h-10 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-900 transition-colors focus:border-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-600/20"
          >
            {SORT_OPTIONS.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>

        <div className="flex items-end lg:col-span-1">
          <Button
            type="button"
            variant="outline"
            onClick={handleReset}
            disabled={!hasActiveFilters}
            className="w-full"
            aria-label="Reset filters"
            title="Reset filters"
            leftIcon={<RotateCcw className="h-4 w-4" />}
          >
            <span className="lg:sr-only">Reset</span>
          </Button>
        </div>
      </div>
    </section>
  );
}
