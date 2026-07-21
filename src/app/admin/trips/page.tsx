"use client";

import { Route } from "lucide-react";
import { useEffect, useMemo, useState } from "react";

import { AdminEmptyState } from "@/features/admin/components/admin-empty-state";
import { AdminSearchFilter } from "@/features/admin/components/admin-search-filter";
import { AdminSectionHeader } from "@/features/admin/components/admin-section-header";
import { AdminShell } from "@/features/admin/components/admin-shell";
import { TripAdminCard } from "@/features/admin/components/trip-admin-card";
import { matchesAdminSearch } from "@/features/admin/lib/admin-search";
import { readAdminTripRecords } from "@/features/admin/lib/admin-metrics";
import type { AdminTripRecord, TripModerationStatus } from "@/features/admin/types";
import type { TripStatus } from "@/features/trips/types";

export default function AdminTripsPage() {
  const [trips, setTrips] = useState<AdminTripRecord[]>([]);
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState<TripStatus | "ALL">("ALL");
  const [moderation, setModeration] = useState<TripModerationStatus | "ALL">("ALL");
  const [ready, setReady] = useState(false);
  useEffect(() => { const timeoutId = window.setTimeout(() => { setTrips(readAdminTripRecords()); setReady(true); }, 0); return () => window.clearTimeout(timeoutId); }, []);
  const filteredTrips = useMemo(() => trips.filter((trip) =>
    (status === "ALL" || trip.status === status) &&
    (moderation === "ALL" || trip.moderationStatus === moderation) &&
    matchesAdminSearch(search, [trip.id, trip.route, trip.driverName, trip.departureDate, trip.departureTime])
  ), [moderation, search, status, trips]);
  return <AdminShell><div className="space-y-6"><AdminSectionHeader title="Trajets" description="Consultez les départs, réservations, statuts d’embarquement et signaux de risque." /><AdminSearchFilter search={search} onSearchChange={setSearch} placeholder="Itinéraire, conducteur, date ou identifiant" filters={[
    { label: "Statut du trajet", value: status, onChange: (value) => setStatus(value as TripStatus | "ALL"), options: [{ value: "ALL", label: "Tous les trajets" }, { value: "PUBLISHED", label: "Publiés" }, { value: "BOARDING", label: "Embarquement" }, { value: "STARTED", label: "Commencés" }, { value: "COMPLETED", label: "Terminés" }, { value: "CANCELLED", label: "Annulés" }, { value: "UNDER_REVIEW", label: "En examen" }] },
    { label: "Modération", value: moderation, onChange: (value) => setModeration(value as TripModerationStatus | "ALL"), options: [{ value: "ALL", label: "Toute modération" }, { value: "NORMAL", label: "Normaux" }, { value: "FLAGGED", label: "Signalés" }, { value: "UNDER_REVIEW", label: "En examen" }] },
  ]} />{!ready ? <p className="text-sm text-slate-500">Chargement des trajets...</p> : filteredTrips.length === 0 ? <AdminEmptyState title="Aucun trajet" description="Aucun trajet ne correspond à ces critères." Icon={Route} /> : <div className="grid gap-3 xl:grid-cols-2">{filteredTrips.map((trip) => <TripAdminCard key={trip.id} trip={trip} />)}</div>}</div></AdminShell>;
}
