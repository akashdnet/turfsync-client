"use client";

import { useState } from "react";
import Link from "next/link";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  Building2,
  ExternalLink,
  MapPin,
  Pencil,
  Plus,
  Trash2,
} from "lucide-react";
import { toast } from "sonner";
import { axiosInstance } from "@/lib/axiosInstance";
import { formatCurrency, getErrorMessage } from "@/lib/utils";
import type { ApiResponse, SportType, Turf } from "@/types";
import { Badge, type BadgeVariant } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Modal } from "@/components/ui/Modal";
import { EmptyState } from "@/components/shared/EmptyState";
import { ErrorState } from "@/components/shared/ErrorState";
import { Pagination } from "@/components/shared/Pagination";
import { TurfCardSkeleton } from "@/components/turfs/TurfCard";
import { TurfFormModal } from "@/components/turfs/TurfFormModal";

const SPORT_BADGE_VARIANTS: Record<SportType, BadgeVariant> = {
  FOOTBALL: "emerald",
  CRICKET: "blue",
  BADMINTON: "teal",
  TENNIS: "amber",
};

const PAGE_LIMIT = 6;

export default function OwnerTurfsPage() {
  const queryClient = useQueryClient();
  const [page, setPage] = useState(1);
  const [formOpen, setFormOpen] = useState(false);
  const [editingTurf, setEditingTurf] = useState<Turf | null>(null);
  const [deletingTurf, setDeletingTurf] = useState<Turf | null>(null);

  const { data, isLoading, isError, error, refetch } = useQuery({
    queryKey: ["owner-turfs", page],
    queryFn: async () => {
      const response = await axiosInstance.get<ApiResponse<Turf[]>>(
        "/turfs/my",
        {
          params: { page, limit: PAGE_LIMIT },
        }
      );
      return response.data;
    },
  });

  const deleteMutation = useMutation({
    mutationFn: async (turfId: string) => {
      const response = await axiosInstance.delete<ApiResponse<null>>(
        `/turfs/${turfId}`
      );
      return response.data;
    },
    onSuccess: () => {
      toast.success("Turf deleted successfully.");
      setDeletingTurf(null);
      void queryClient.invalidateQueries({ queryKey: ["owner-turfs"] });
      void queryClient.invalidateQueries({ queryKey: ["turfs"] });
      void queryClient.invalidateQueries({ queryKey: ["featured-turfs"] });
      void queryClient.invalidateQueries({ queryKey: ["dashboard-stats"] });
    },
    onError: (mutationError: unknown) => {
      toast.error(
        getErrorMessage(mutationError, "Could not delete this turf.")
      );
    },
  });

  const turfs = data?.data ?? [];
  const meta = data?.meta;

  const openCreateModal = (): void => {
    setEditingTurf(null);
    setFormOpen(true);
  };

  const openEditModal = (turf: Turf): void => {
    setEditingTurf(turf);
    setFormOpen(true);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div className="space-y-1">
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            My Turfs
          </h1>
          <p className="text-sm text-slate-600">
            Add new sports venues, update hourly pricing, or manage existing
            listings.
          </p>
        </div>

        <Button
          onClick={openCreateModal}
          leftIcon={<Plus className="h-4 w-4" />}
        >
          Add New Turf
        </Button>
      </div>

      {isLoading ? (
        <div
          role="status"
          aria-busy="true"
          className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
        >
          {Array.from({ length: 3 }).map((_, index) => (
            <TurfCardSkeleton key={index} />
          ))}
        </div>
      ) : isError ? (
        <ErrorState
          title="Could not load your turfs"
          message={getErrorMessage(error)}
          onRetry={() => {
            void refetch();
          }}
        />
      ) : turfs.length === 0 ? (
        <EmptyState
          icon={<Building2 className="h-6 w-6" aria-hidden="true" />}
          title="No turfs listed yet"
          description="Publish your first venue to start receiving player bookings."
          action={
            <Button
              onClick={openCreateModal}
              leftIcon={<Plus className="h-4 w-4" />}
            >
              Add New Turf
            </Button>
          }
        />
      ) : (
        <>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {turfs.map((turf) => (
              <article
                key={turf.id}
                className="flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-900">
                  {turf.imageUrl ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={turf.imageUrl}
                      alt={turf.name}
                      loading="lazy"
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center text-emerald-400">
                      <Building2 className="h-10 w-10 opacity-70" aria-hidden="true" />
                    </div>
                  )}
                  <div className="absolute left-3 top-3">
                    <Badge variant={SPORT_BADGE_VARIANTS[turf.sportType]}>
                      {turf.sportType}
                    </Badge>
                  </div>
                </div>

                <div className="flex flex-1 flex-col p-5">
                  <div className="flex items-start justify-between gap-2">
                    <h2 className="line-clamp-1 text-base font-semibold text-slate-900">
                      {turf.name}
                    </h2>
                    <Link
                      href={`/turfs/${turf.id}`}
                      aria-label={`View ${turf.name}`}
                      title="Open public page"
                      className="shrink-0 rounded p-1 text-slate-400 hover:bg-slate-100 hover:text-emerald-700"
                    >
                      <ExternalLink className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </div>

                  <p className="mt-1 flex items-center gap-1.5 text-sm text-slate-600">
                    <MapPin
                      className="h-3.5 w-3.5 shrink-0 text-slate-400"
                      aria-hidden="true"
                    />
                    <span className="truncate">{turf.location}</span>
                  </p>

                  <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-slate-500">
                    {turf.description}
                  </p>

                  <p className="mt-4 text-lg font-bold text-slate-900">
                    {formatCurrency(turf.pricePerHour)}
                    <span className="text-xs font-medium text-slate-500">
                      /hr
                    </span>
                  </p>

                  <div className="mt-auto flex items-center gap-2 border-t border-slate-100 pt-4 mt-4">
                    <Button
                      variant="outline"
                      size="sm"
                      className="flex-1"
                      onClick={() => openEditModal(turf)}
                      leftIcon={<Pencil className="h-3.5 w-3.5" />}
                    >
                      Edit
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      className="flex-1 text-rose-600 hover:bg-rose-50 hover:text-rose-700"
                      onClick={() => setDeletingTurf(turf)}
                      leftIcon={<Trash2 className="h-3.5 w-3.5" />}
                    >
                      Delete
                    </Button>
                  </div>
                </div>
              </article>
            ))}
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

      <TurfFormModal
        isOpen={formOpen}
        onClose={() => {
          setFormOpen(false);
          setEditingTurf(null);
        }}
        turf={editingTurf}
      />

      <Modal
        isOpen={Boolean(deletingTurf)}
        onClose={() => {
          if (!deleteMutation.isPending) {
            setDeletingTurf(null);
          }
        }}
        size="sm"
        title="Delete Turf"
        description="Players will no longer be able to view or book this venue."
      >
        {deletingTurf ? (
          <div className="space-y-5">
            <div className="rounded-lg border border-slate-200 bg-slate-50 p-3.5 text-sm">
              <p className="font-semibold text-slate-900">
                {deletingTurf.name}
              </p>
              <p className="mt-0.5 text-xs text-slate-600">
                {deletingTurf.location} ·{" "}
                {formatCurrency(deletingTurf.pricePerHour)}/hr
              </p>
            </div>

            <div className="flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
              <Button
                variant="outline"
                disabled={deleteMutation.isPending}
                onClick={() => setDeletingTurf(null)}
              >
                Keep Turf
              </Button>
              <Button
                variant="danger"
                isLoading={deleteMutation.isPending}
                disabled={deleteMutation.isPending}
                onClick={() => deleteMutation.mutate(deletingTurf.id)}
              >
                Confirm Delete
              </Button>
            </div>
          </div>
        ) : null}
      </Modal>
    </div>
  );
}
