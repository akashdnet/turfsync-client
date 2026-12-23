import type { HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

export type BadgeVariant =
  | "default"
  | "emerald"
  | "amber"
  | "blue"
  | "teal"
  | "rose"
  | "slate";

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant;
}

const variantClasses: Record<BadgeVariant, string> = {
  default: "bg-stone-100 text-zinc-900 border-stone-200",
  emerald: "bg-lime-100 text-lime-900 border-lime-300",
  amber: "bg-amber-100 text-amber-800 border-amber-200",
  blue: "bg-blue-100 text-blue-800 border-blue-200",
  teal: "bg-teal-100 text-teal-800 border-teal-200",
  rose: "bg-rose-100 text-rose-800 border-rose-200",
  slate: "bg-zinc-950 text-white border-zinc-900",
};

export function Badge({
  className,
  variant = "default",
  ...props
}: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold tracking-tight whitespace-nowrap",
        variantClasses[variant],
        className
      )}
      {...props}
    />
  );
}
