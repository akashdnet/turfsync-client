"use client";

import Link from "next/link";
import { useQuery } from "@tanstack/react-query";
import { ArrowRight } from "lucide-react";
import { axiosInstance } from "@/lib/axiosInstance";
import { getErrorMessage } from "@/lib/utils";
import type { ApiResponse, Turf } from "@/types";
import { TurfCard, TurfCardSkeleton } from "@/components/turfs/TurfCard";
import { EmptyState } from "@/components/shared/EmptyState";
import { ErrorState } from "@/components/shared/ErrorState";
import { Button } from "@/components/ui/Button";

export function FeaturedTurfsSection() {
  const { data, isLoading, isError, error, refetch } = useQuery({
    queryKey: ["featured-turfs"],
    queryFn: async () => {
      const response = await axiosInstance.get<ApiResponse<Turf[]>>("/turfs", {
        params: { limit: 6 },
      });
      return response.data.data ?? [];
    },
  });

  if (isLoading) {
    return (
      <div
        role="status"
        aria-busy="true"
        aria-label="Loading featured turfs"
        className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
      >
        {Array.from({ length: 6 }).map((_, index) => (
          <TurfCardSkeleton key={index} />
        ))}
      </div>
    );
  }

  if (isError) {
    return (
      <ErrorState
        title="Unable to load featured turfs"
        message={getErrorMessage(error, "Please check your connection and try again.")}
        onRetry={() => {
          void refetch();
        }}
      />
    );
  }

  if (!data || data.length === 0) {
    return (
      <EmptyState
        title="No turfs available yet"
        description="Check back soon as new sports venues are added across Bangladesh."
        action={
          <Link href="/turfs">
            <Button rightIcon={<ArrowRight className="h-4 w-4" />}>
              Explore All Turfs
            </Button>
          </Link>
        }
      />
    );
  }

  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
      {data.map((turf) => (
        <TurfCard key={turf.id} turf={turf} />
      ))}
    </div>
  );
}
