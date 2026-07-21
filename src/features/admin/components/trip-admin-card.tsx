import { ArrowRight, CalendarDays, Users } from "lucide-react";
import Link from "next/link";

import { AdminStatusBadge } from "@/features/admin/components/admin-status-badge";
import type { AdminTripRecord } from "@/features/admin/types";

export function TripAdminCard({ trip }: { trip: AdminTripRecord }) {
  return (
    <Link href={`/admin/trips/${trip.id}`} className="block rounded-lg border border-slate-200 bg-white p-4 shadow-sm transition hover:border-slate-300 hover:shadow-md">
      <div className="flex flex-wrap items-start justify-between gap-3"><div><h2 className="text-lg font-semibold text-ivogo-black">{trip.route}</h2><p className="mt-1 text-sm text-slate-500">{trip.driverName}</p></div><div className="flex flex-wrap gap-2"><AdminStatusBadge status={trip.status} />{trip.moderationStatus !== "NORMAL" ? <AdminStatusBadge status={trip.moderationStatus} /> : null}</div></div>
      <div className="mt-4 flex flex-wrap gap-4 border-t border-slate-100 pt-3 text-xs text-slate-500"><span className="flex items-center gap-1"><CalendarDays className="size-3.5" aria-hidden="true" />{trip.departureDate} · {trip.departureTime}</span><span className="flex items-center gap-1"><Users className="size-3.5" aria-hidden="true" />{trip.reservationsCount} réservations</span><span>{new Intl.NumberFormat("fr-CI").format(trip.pricePerSeat)} FCFA / place</span><ArrowRight className="ml-auto size-4 text-slate-400" aria-hidden="true" /></div>
    </Link>
  );
}
