"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

export interface FaqItem {
  question: string;
  answer: string;
}

export interface FaqSectionProps {
  title?: string;
  description?: string;
  items: readonly FaqItem[];
  className?: string;
}

export function FaqSection({
  title = "Frequently Asked Questions",
  description = "Quick answers about booking slots, payments, and listing your turf on TurfSync.",
  items,
  className,
}: FaqSectionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className={cn("space-y-8", className)}>
      <div className="mx-auto max-w-2xl text-center space-y-2">
        <h2 className="text-2xl font-bold tracking-tight text-zinc-950 sm:text-3xl">
          {title}
        </h2>
        <p className="text-sm text-zinc-600 sm:text-base">{description}</p>
      </div>

      <div className="mx-auto max-w-3xl divide-y divide-stone-200 overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-sm">
        {items.map((item, index) => {
          const isOpen = openIndex === index;
          return (
            <div key={item.question}>
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => setOpenIndex(isOpen ? null : index)}
                className="flex w-full items-center justify-between gap-4 px-6 py-4 text-left transition-colors hover:bg-stone-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-lime-500 cursor-pointer"
              >
                <span className="text-sm font-semibold text-zinc-950 sm:text-base">
                  {item.question}
                </span>
                <ChevronDown
                  className={cn(
                    "h-5 w-5 shrink-0 text-lime-700 transition-transform duration-200",
                    isOpen && "rotate-180"
                  )}
                  aria-hidden="true"
                />
              </button>
              {isOpen ? (
                <div className="px-6 pb-5 pt-0 text-sm leading-relaxed text-zinc-600">
                  {item.answer}
                </div>
              ) : null}
            </div>
          );
        })}
      </div>
    </div>
  );
}
