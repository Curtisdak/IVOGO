"use client";

import { Star } from "lucide-react";

import { cn } from "@/lib/utils";

type StarRatingInputProps = {
  value: number;
  onChange: (value: number) => void;
  disabled?: boolean;
};

export function StarRatingInput({
  value,
  onChange,
  disabled = false,
}: StarRatingInputProps) {
  return (
    <div className="flex items-center gap-1">
      {[1, 2, 3, 4, 5].map((rating) => {
        const selected = rating <= value;

        return (
          <button
            key={rating}
            type="button"
            disabled={disabled}
            aria-label={`${rating} étoile${rating > 1 ? "s" : ""}`}
            onClick={() => onChange(rating)}
            className="rounded-md p-1 text-ivogo-orange transition hover:bg-orange-50 disabled:cursor-not-allowed disabled:opacity-60"
          >
            <Star
              className={cn(
                "size-8",
                selected ? "fill-ivogo-orange" : "fill-transparent"
              )}
              aria-hidden="true"
            />
          </button>
        );
      })}
      <span className="ml-2 text-sm font-semibold text-ivogo-black">
        {value > 0 ? `${value}/5` : "Choisir"}
      </span>
    </div>
  );
}
