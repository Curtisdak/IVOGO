"use client";

import { useMemo, useState } from "react";
import { Search } from "lucide-react";

import { MobileHeader } from "@/components/layout/mobile-header";
import { MobileShell } from "@/components/layout/mobile-shell";
import { MotionSection } from "@/components/shared/motion-section";
import {
  TripSearchForm,
  type TripSearchValues,
} from "@/features/trips/components/trip-search-form";
import { TripResultsList } from "@/features/trips/components/trip-results-list";
import { mockTrips } from "@/features/trips/mock-trips";

export default function TripsPage() {
  const [filters, setFilters] = useState<TripSearchValues>({
    fromCity: "Abidjan",
    toCity: "",
    departureDate: "",
    passengers: 1,
  });

  const trips = useMemo(() => {
    return mockTrips.filter((trip) => {
      const fromMatches = filters.fromCity
        ? `${trip.fromCity} ${trip.departureArea}`
            .toLowerCase()
            .includes(filters.fromCity.toLowerCase())
        : true;
      const toMatches = filters.toCity
        ? `${trip.toCity} ${trip.arrivalArea}`
            .toLowerCase()
            .includes(filters.toCity.toLowerCase())
        : true;
      const dateMatches = filters.departureDate
        ? trip.departureDate === filters.departureDate
        : true;
      const seatsMatch = trip.availableSeats >= Number(filters.passengers ?? 1);

      return fromMatches && toMatches && dateMatches && seatsMatch;
    });
  }, [filters]);

  return (
    <MobileShell withBottomNav>
      <MobileHeader backHref="/home" title="Rechercher" />
      <div className="space-y-6 px-5 pb-6 pt-6">
        <MotionSection>
          <p className="text-sm font-semibold text-ivogo-orange">Trajets</p>
          <h1 className="mt-2 text-3xl font-semibold leading-9 text-ivogo-black">
            Trouver un trajet
          </h1>
          <p className="mt-2 flex items-center gap-2 text-sm text-slate-600">
            <Search className="size-4" aria-hidden="true" />
            Recherchez les trajets disponibles en Cote d&apos;Ivoire.
          </p>
        </MotionSection>

        <MotionSection delay={0.08}>
          <TripSearchForm onSearch={setFilters} />
        </MotionSection>

        <MotionSection delay={0.16}>
          <p className="mb-3 text-sm font-semibold text-slate-600">
            {trips.length} trajet{trips.length > 1 ? "s" : ""} trouve
            {trips.length > 1 ? "s" : ""}
          </p>
          <TripResultsList trips={trips} />
        </MotionSection>
      </div>
    </MobileShell>
  );
}
