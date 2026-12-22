"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, MapPin } from "lucide-react";
import type { SportType, Turf } from "@/types";
import { Badge, type BadgeVariant } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { formatCurrency } from "@/lib/utils";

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

export interface TurfCardProps {
  turf: Turf;
}

export function TurfCard({ turf }: TurfCardProps) {
  const [imageFailed, setImageFailed] = useState(false);
  const showImage = Boolean(turf.imageUrl) && !imageFailed;

  return (
    <article className="group flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm transition-shadow hover:shadow-md">
      <Link
        href={`/turfs/${turf.id}`}
        className="relative aspect-[16/10] w-full overflow-hidden bg-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-emerald-600"
      >
        {showImage ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={turf.imageUrl ?? undefined}
            alt={turf.name}
            loading="lazy"
            onError={() => setImageFailed(true)}
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center bg-slate-900 text-emerald-400">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-10 w-10 opacity-80"
              aria-hidden="true"
            >
              <rect x="2" y="5" width="20" height="14" rx="2" />
              <line x1="12" y1="5" x2="12" y2="19" />
              <circle cx="12" cy="12" r="3" />
            </svg>
            <span className="mt-2 text-xs font-medium text-slate-300">
              {SPORT_LABELS[turf.sportType]} Venue
            </span>
          </div>
        )}

        <div className="absolute left-3 top-3">
          <Badge variant={SPORT_BADGE_VARIANTS[turf.sportType]}>
            {SPORT_LABELS[turf.sportType]}
          </Badge>
        </div>
      </Link>

      <div className="flex flex-1 flex-col p-5">
        <Link
          href={`/turfs/${turf.id}`}
          className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 rounded"
        >
          <h3 className="line-clamp-1 text-base font-semibold text-slate-900 transition-colors group-hover:text-emerald-700">
            {turf.name}
          </h3>
        </Link>

        <p className="mt-1.5 flex items-center gap-1.5 text-sm text-slate-600">
          <MapPin className="h-3.5 w-3.5 shrink-0 text-slate-400" aria-hidden="true" />
          <span className="truncate">{turf.location}</span>
        </p>

        <p className="mt-2.5 line-clamp-2 text-xs leading-relaxed text-slate-500">
          {turf.description}
        </p>

        <div className="mt-auto flex items-center justify-between gap-3 border-t border-slate-100 pt-4 mt-4">
          <div>
            <p className="text-lg font-bold text-slate-900">
              {formatCurrency(turf.pricePerHour)}
              <span className="text-xs font-medium text-slate-500">/hr</span>
            </p>
          </div>

          <Link href={`/turfs/${turf.id}`}>
            <Button
              size="sm"
              rightIcon={<ArrowRight className="h-3.5 w-3.5" />}
            >
              View &amp; Book
            </Button>
          </Link>
        </div>
      </div>
    </article>
  );
}

export function TurfCardSkeleton() {
  return (
    <div
      aria-hidden="true"
      className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm"
    >
      <div className="aspect-[16/10] w-full animate-pulse bg-slate-200" />
      <div className="space-y-3 p-5">
        <div className="h-5 w-3/4 animate-pulse rounded bg-slate-200" />
        <div className="h-4 w-1/2 animate-pulse rounded bg-slate-200" />
        <div className="space-y-1.5 pt-1">
          <div className="h-3 w-full animate-pulse rounded bg-slate-100" />
          <div className="h-3 w-5/6 animate-pulse rounded bg-slate-100" />
        </div>
        <div className="flex items-center justify-between border-t border-slate-100 pt-4">
          <div className="h-6 w-20 animate-pulse rounded bg-slate-200" />
          <div className="h-8 w-28 animate-pulse rounded-lg bg-slate-200" />
        </div>
      </div>
    </div>
  );
}
