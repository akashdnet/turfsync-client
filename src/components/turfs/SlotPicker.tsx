"use client";

import { useQuery } from "@tanstack/react-query";
import { CalendarDays, Clock, Lock } from "lucide-react";
import { axiosInstance } from "@/lib/axiosInstance";
import { cn, getErrorMessage } from "@/lib/utils";
import type { ApiResponse, TurfSlotsData } from "@/types";
import { ErrorState } from "@/components/shared/ErrorState";
import { Skeleton } from "@/components/ui/Skeleton";

const DEFAULT_SLOTS: readonly string[] = [
  "06:00-07:00",
  "07:00-08:00",
  "08:00-09:00",
  "09:00-10:00",
  "10:00-11:00",
  "11:00-12:00",
  "12:00-13:00",
  "13:00-14:00",
  "14:00-15:00",
  "15:00-16:00",
  "16:00-17:00",
  "17:00-18:00",
  "18:00-19:00",
  "19:00-20:00",
  "20:00-21:00",
  "21:00-22:00",
  "22:00-23:00",
];

export function getTodayLocalDate(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export interface SlotPickerProps {
  turfId: string;
  selectedDate: string;
  selectedSlot: string | null;
  onDateChange: (date: string) => void;
  onSlotSelect: (slot: string | null) => void;
}

export function SlotPicker({
  turfId,
  selectedDate,
  selectedSlot,
  onDateChange,
  onSlotSelect,
}: SlotPickerProps) {
  const minDate = getTodayLocalDate();

  const { data, isLoading, isError, error, refetch, isFetching } = useQuery({
    queryKey: ["turf-slots", turfId, selectedDate],
    queryFn: async () => {
      const response = await axiosInstance.get<ApiResponse<TurfSlotsData>>(
        "/bookings/slots",
        {
          params: { turfId, date: selectedDate },
        }
      );
      return response.data.data;
    },
    enabled: Boolean(turfId && selectedDate),
  });

  const allSlots =
    data?.allSlots && data.allSlots.length > 0 ? data.allSlots : DEFAULT_SLOTS;
  const bookedSet = new Set(data?.bookedSlots ?? []);
  const availableCount = allSlots.filter((slot) => !bookedSet.has(slot)).length;

  return (
    <div className="space-y-5">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div className="w-full max-w-xs space-y-1.5">
          <label
            htmlFor="booking-date"
            className="flex items-center gap-1.5 text-sm font-medium text-slate-700"
          >
            <CalendarDays className="h-4 w-4 text-emerald-600" aria-hidden="true" />
            Select Date
          </label>
          <input
            id="booking-date"
            type="date"
            min={minDate}
            value={selectedDate}
            onChange={(event) => {
              const nextDate = event.target.value;
              if (nextDate) {
                onDateChange(nextDate);
                onSlotSelect(null);
              }
            }}
            className="h-10 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-900 transition-colors focus:border-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-600/20"
          />
        </div>

        {!isLoading && !isError ? (
          <p className="text-sm text-slate-600">
            <span className="font-semibold text-emerald-700">
              {availableCount}
            </span>{" "}
            of {allSlots.length} slots open
            {isFetching ? (
              <span className="ml-2 text-xs text-slate-400">Updating...</span>
            ) : null}
          </p>
        ) : null}
      </div>

      <div className="flex flex-wrap items-center gap-4 text-xs text-slate-600">
        <span className="inline-flex items-center gap-1.5">
          <span
            className="h-3 w-3 rounded border border-emerald-300 bg-white"
            aria-hidden="true"
          />
          Available
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span
            className="h-3 w-3 rounded border border-emerald-600 bg-emerald-600"
            aria-hidden="true"
          />
          Selected
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span
            className="h-3 w-3 rounded border border-slate-200 bg-slate-100"
            aria-hidden="true"
          />
          Booked
        </span>
      </div>

      {isLoading ? (
        <div
          role="status"
          aria-busy="true"
          aria-label="Loading time slots"
          className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-4"
        >
          {Array.from({ length: 12 }).map((_, index) => (
            <Skeleton key={index} className="h-11 w-full" />
          ))}
        </div>
      ) : isError ? (
        <ErrorState
          title="Could not load time slots"
          message={getErrorMessage(error, "Please try refreshing slot availability.")}
          onRetry={() => {
            void refetch();
          }}
        />
      ) : (
        <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-4">
          {allSlots.map((slot) => {
            const isBooked = bookedSet.has(slot);
            const isSelected = selectedSlot === slot && !isBooked;

            return (
              <button
                key={slot}
                type="button"
                disabled={isBooked}
                aria-pressed={isSelected}
                aria-label={
                  isBooked
                    ? `${slot} is already booked`
                    : isSelected
                      ? `${slot} selected`
                      : `Select ${slot}`
                }
                onClick={() => onSlotSelect(isSelected ? null : slot)}
                className={cn(
                  "flex h-11 items-center justify-center gap-1.5 rounded-lg border px-2 text-xs font-semibold transition-colors",
                  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 focus-visible:ring-offset-1",
                  isBooked
                    ? "cursor-not-allowed border-slate-200 bg-slate-100 text-slate-400 line-through"
                    : isSelected
                      ? "cursor-pointer border-emerald-600 bg-emerald-600 text-white shadow-sm"
                      : "cursor-pointer border-emerald-200 bg-white text-slate-800 hover:border-emerald-500 hover:bg-emerald-50 hover:text-emerald-800"
                )}
              >
                {isBooked ? (
                  <Lock className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                ) : (
                  <Clock
                    className={cn(
                      "h-3.5 w-3.5 shrink-0",
                      isSelected ? "text-emerald-100" : "text-emerald-600"
                    )}
                    aria-hidden="true"
                  />
                )}
                <span>{slot}</span>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
