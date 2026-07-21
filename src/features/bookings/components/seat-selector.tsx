"use client";

import Link from "next/link";
import { Minus, Plus, UsersRound } from "lucide-react";
import { useState } from "react";

import { buttonVariants } from "@/components/ui/button";
import { FeeBreakdown } from "@/features/bookings/components/fee-breakdown";
import { cn } from "@/lib/utils";

type SeatSelectorProps = {
  tripId: string;
  availableSeats: number;
  pricePerSeat: number;
  totalSeats?: number;
};

export function SeatSelector({
  tripId,
  availableSeats,
  pricePerSeat,
}: SeatSelectorProps) {
  const [seats, setSeats] = useState(1);

  function decrement() {
    setSeats((current) => Math.max(1, current - 1));
  }

  function increment() {
    setSeats((current) => Math.min(availableSeats, current + 1));
  }

  return (
    <div className="space-y-5">
      <section className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
        <div className="flex gap-3">
          <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-orange-50 text-ivogo-orange">
            <UsersRound className="size-5" aria-hidden="true" />
          </div>
          <div>
            <h2 className="text-lg font-semibold text-ivogo-black">
              Choisir les places
            </h2>
            <p className="mt-1 text-sm leading-5 text-slate-600">
              {availableSeats} place{availableSeats > 1 ? "s" : ""} disponible
              {availableSeats > 1 ? "s" : ""} pour ce trajet.
            </p>
          </div>
        </div>

        <div className="mt-5 flex items-center justify-between rounded-lg bg-slate-50 p-3">
          <button
            type="button"
            onClick={decrement}
            disabled={seats === 1}
            aria-label="Retirer une place"
            className="flex size-10 items-center justify-center rounded-lg border border-slate-200 bg-white text-ivogo-black disabled:opacity-40"
          >
            <Minus className="size-4" aria-hidden="true" />
          </button>
          <div className="text-center">
            <p className="text-3xl font-semibold text-ivogo-black">{seats}</p>
            <p className="text-xs font-medium text-slate-500">
              passager{seats > 1 ? "s" : ""}
            </p>
          </div>
          <button
            type="button"
            onClick={increment}
            disabled={seats === availableSeats}
            aria-label="Ajouter une place"
            className="flex size-10 items-center justify-center rounded-lg border border-slate-200 bg-white text-ivogo-black disabled:opacity-40"
          >
            <Plus className="size-4" aria-hidden="true" />
          </button>
        </div>
      </section>

      <FeeBreakdown pricePerSeat={pricePerSeat} seats={seats} />

      <Link
        href={`/trips/${tripId}/reserve/summary?seats=${seats}`}
        className={cn(
          buttonVariants({ size: "lg" }),
          "h-12 w-full rounded-lg bg-ivogo-orange text-base font-semibold text-ivogo-black hover:bg-orange-400"
        )}
      >
        Continuer vers le resume
      </Link>
    </div>
  );
}
