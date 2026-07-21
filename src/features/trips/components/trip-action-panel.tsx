"use client";

import { useRouter } from "next/navigation";
import { AlertTriangle, CheckCircle2, PlayCircle } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  markTripBookingsCompleted,
  updateBoardingTripStatus,
} from "@/features/bookings/lib/boarding-storage";
import type { MockPassengerReservation } from "@/features/bookings/mock-passengers";
import { updateStoredDriverTripStatus } from "@/features/trips/lib/trip-storage";
import type { TripStatus } from "@/features/trips/types";

type TripActionPanelProps = {
  tripId: string;
  status: TripStatus;
  passengers: MockPassengerReservation[];
};

export function TripActionPanel({
  tripId,
  status,
  passengers,
}: TripActionPanelProps) {
  const router = useRouter();
  const boardedPassengers = passengers.filter(
    (passenger) =>
      passenger.bookingStatus === "BOARDED" ||
      passenger.bookingStatus === "COMPLETED"
  );
  const canStart = boardedPassengers.length > 0;
  const canComplete = status === "STARTED";

  function startTrip() {
    if (!canStart) {
      return;
    }

    updateBoardingTripStatus(tripId, "STARTED");
    updateStoredDriverTripStatus(tripId, "STARTED");
    router.push(`/driver/trips/${tripId}/active`);
  }

  function completeTrip() {
    if (!canComplete) {
      return;
    }

    updateBoardingTripStatus(tripId, "COMPLETED");
    updateStoredDriverTripStatus(tripId, "COMPLETED");
    markTripBookingsCompleted(
      tripId,
      boardedPassengers.map((passenger) => passenger.bookingId)
    );
    router.push(`/driver/trips/${tripId}/completed`);
  }

  return (
    <section className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
      <p className="font-semibold text-ivogo-black">Actions du trajet</p>
      {!canStart ? (
        <div className="mt-3 rounded-lg bg-orange-50 p-3 text-sm leading-5 text-slate-700">
          <AlertTriangle className="mr-2 inline size-4 text-ivogo-orange" />
          Scannez au moins un QR Code avant de démarrer le trajet.
        </div>
      ) : (
        <div className="mt-3 rounded-lg bg-green-50 p-3 text-sm leading-5 text-slate-700">
          Après le premier scan, le trajet est considéré comme commencé. Le
          conducteur ne peut plus annuler le trajet pour générer un Crédit IvoGo.
        </div>
      )}

      <div className="mt-4 grid gap-2">
        <Button
          type="button"
          disabled={!canStart || status === "STARTED" || status === "COMPLETED"}
          onClick={startTrip}
          className="h-11 bg-ivogo-orange text-ivogo-black hover:bg-orange-400"
        >
          <PlayCircle className="size-4" aria-hidden="true" />
          Démarrer le trajet
        </Button>
        <Button
          type="button"
          disabled={!canComplete}
          onClick={completeTrip}
          className="h-11 bg-ivogo-green text-white hover:bg-green-600"
        >
          <CheckCircle2 className="size-4" aria-hidden="true" />
          Marquer comme terminé
        </Button>
      </div>
    </section>
  );
}
