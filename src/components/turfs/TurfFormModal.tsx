"use client";

import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { z } from "zod";
import { axiosInstance } from "@/lib/axiosInstance";
import { getErrorMessage } from "@/lib/utils";
import type { ApiResponse, Turf } from "@/types";
import { Modal } from "@/components/ui/Modal";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";

const turfSchema = z.object({
  name: z
    .string()
    .trim()
    .min(3, "Turf name must be at least 3 characters")
    .max(100, "Turf name must be under 100 characters"),
  sportType: z.enum(["FOOTBALL", "CRICKET", "BADMINTON", "TENNIS"]),
  location: z
    .string()
    .trim()
    .min(3, "Location must be at least 3 characters")
    .max(120, "Location must be under 120 characters"),
  pricePerHour: z
    .number({ message: "Enter a valid hourly rate" })
    .int("Hourly rate must be a whole number in BDT")
    .min(100, "Minimum hourly rate is ৳100"),
  imageUrl: z
    .string()
    .trim()
    .refine(
      (value) => value === "" || /^https?:\/\/.+/i.test(value),
      "Enter a valid image URL starting with http:// or https://"
    ),
  description: z
    .string()
    .trim()
    .min(10, "Description must be at least 10 characters")
    .max(500, "Description must be under 500 characters"),
});

type TurfFormValues = z.infer<typeof turfSchema>;

export interface TurfFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  turf?: Turf | null;
}

const SPORT_OPTIONS = [
  { value: "FOOTBALL", label: "Football" },
  { value: "CRICKET", label: "Cricket" },
  { value: "BADMINTON", label: "Badminton" },
  { value: "TENNIS", label: "Tennis" },
] as const;

export function TurfFormModal({ isOpen, onClose, turf }: TurfFormModalProps) {
  const queryClient = useQueryClient();
  const isEditing = Boolean(turf);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<TurfFormValues>({
    resolver: zodResolver(turfSchema),
    defaultValues: {
      name: "",
      sportType: "FOOTBALL",
      location: "",
      pricePerHour: 1500,
      imageUrl: "",
      description: "",
    },
  });

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    if (turf) {
      reset({
        name: turf.name,
        sportType: turf.sportType,
        location: turf.location,
        pricePerHour: turf.pricePerHour,
        imageUrl: turf.imageUrl ?? "",
        description: turf.description,
      });
    } else {
      reset({
        name: "",
        sportType: "FOOTBALL",
        location: "",
        pricePerHour: 1500,
        imageUrl: "",
        description: "",
      });
    }
  }, [isOpen, turf, reset]);

  const mutation = useMutation({
    mutationFn: async (values: TurfFormValues) => {
      const payload = {
        name: values.name,
        sportType: values.sportType,
        location: values.location,
        pricePerHour: values.pricePerHour,
        description: values.description,
        ...(values.imageUrl ? { imageUrl: values.imageUrl } : {}),
      };

      if (turf) {
        const response = await axiosInstance.patch<ApiResponse<Turf>>(
          `/turfs/${turf.id}`,
          payload
        );
        return response.data;
      }

      const response = await axiosInstance.post<ApiResponse<Turf>>(
        "/turfs",
        payload
      );
      return response.data;
    },
    onSuccess: () => {
      toast.success(
        isEditing ? "Turf updated successfully." : "New turf added successfully."
      );
      void queryClient.invalidateQueries({ queryKey: ["owner-turfs"] });
      void queryClient.invalidateQueries({ queryKey: ["turfs"] });
      void queryClient.invalidateQueries({ queryKey: ["featured-turfs"] });
      void queryClient.invalidateQueries({ queryKey: ["dashboard-stats"] });
      onClose();
    },
    onError: (error: unknown) => {
      toast.error(
        getErrorMessage(
          error,
          isEditing
            ? "Could not update this turf. Please try again."
            : "Could not create this turf. Please try again."
        )
      );
    },
  });

  const onSubmit = (values: TurfFormValues): void => {
    mutation.mutate(values);
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      size="lg"
      title={isEditing ? "Edit Turf" : "Add New Turf"}
      description={
        isEditing
          ? "Update your venue details and hourly rate."
          : "Publish a sports venue with hourly pricing in BDT (৳)."
      }
    >
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <Input
            label="Turf Name"
            placeholder="Banani Arena 7-a-Side"
            error={errors.name?.message}
            disabled={mutation.isPending}
            {...register("name")}
          />

          <div className="space-y-1.5">
            <label
              htmlFor="turf-form-sport"
              className="block text-sm font-medium text-slate-700"
            >
              Sport Type
            </label>
            <select
              id="turf-form-sport"
              disabled={mutation.isPending}
              className="h-10 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-900 transition-colors focus:border-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-600/20 disabled:cursor-not-allowed disabled:bg-slate-100"
              {...register("sportType")}
            >
              {SPORT_OPTIONS.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
            {errors.sportType?.message ? (
              <p role="alert" className="text-xs font-medium text-rose-600">
                {errors.sportType.message}
              </p>
            ) : null}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <Input
            label="Location"
            placeholder="Banani, Dhaka"
            error={errors.location?.message}
            disabled={mutation.isPending}
            {...register("location")}
          />

          <Input
            label="Price Per Hour (BDT ৳)"
            type="number"
            min={100}
            step={50}
            placeholder="2500"
            error={errors.pricePerHour?.message}
            disabled={mutation.isPending}
            {...register("pricePerHour", { valueAsNumber: true })}
          />
        </div>

        <Input
          label="Cover Image URL (Optional)"
          type="url"
          placeholder="https://images.unsplash.com/..."
          error={errors.imageUrl?.message}
          disabled={mutation.isPending}
          {...register("imageUrl")}
        />

        <div className="space-y-1.5">
          <label
            htmlFor="turf-form-description"
            className="block text-sm font-medium text-slate-700"
          >
            Description
          </label>
          <textarea
            id="turf-form-description"
            rows={3}
            disabled={mutation.isPending}
            placeholder="Describe the playing surface, lighting, seating, and parking facilities..."
            className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 transition-colors focus:border-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-600/20 disabled:cursor-not-allowed disabled:bg-slate-100"
            {...register("description")}
          />
          {errors.description?.message ? (
            <p role="alert" className="text-xs font-medium text-rose-600">
              {errors.description.message}
            </p>
          ) : null}
        </div>

        <div className="flex flex-col-reverse gap-2.5 border-t border-slate-100 pt-4 sm:flex-row sm:justify-end">
          <Button
            type="button"
            variant="outline"
            onClick={onClose}
            disabled={mutation.isPending}
          >
            Cancel
          </Button>
          <Button
            type="submit"
            isLoading={mutation.isPending}
            disabled={mutation.isPending}
          >
            {isEditing ? "Save Changes" : "Add Turf"}
          </Button>
        </div>
      </form>
    </Modal>
  );
}
