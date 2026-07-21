import { Car } from "lucide-react";

import type { Vehicle } from "@/features/vehicles/types";

type VehiclePreviewCardProps = {
  vehicle: Vehicle | null;
};

export function VehiclePreviewCard({ vehicle }: VehiclePreviewCardProps) {
  if (!vehicle) {
    return (
      <section className="rounded-lg border border-dashed border-slate-300 bg-white p-4 text-sm text-slate-500">
        Aucun véhicule enregistré pour le moment.
      </section>
    );
  }

  return (
    <section className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
      <div className="flex gap-3">
        <div className="flex size-11 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-slate-500">
          <Car className="size-6" aria-hidden="true" />
        </div>
        <div>
          <p className="font-semibold text-ivogo-black">
            {vehicle.brand} {vehicle.model}
          </p>
          <p className="mt-1 text-sm text-slate-500">
            {vehicle.color} • {vehicle.plateNumber}
          </p>
          <p className="mt-1 text-sm text-slate-500">
            {vehicle.seats} place{vehicle.seats > 1 ? "s" : ""} disponible
            {vehicle.seats > 1 ? "s" : ""}
            {vehicle.hasAirConditioning ? " • Climatisation" : ""}
          </p>
        </div>
      </div>
    </section>
  );
}
