import { ArrowRight, MessageSquareText, Route } from "lucide-react";
import Link from "next/link";

import { AdminStatusBadge } from "@/features/admin/components/admin-status-badge";
import { analyzeCancellationResponses } from "@/features/disputes/lib/cancellation-confirmation";
import type { Dispute } from "@/features/disputes/types";
import { findTripById } from "@/features/trips/mock-trips";

export function DisputeAdminCard({ dispute }: { dispute: Dispute }) {
  const trip = findTripById(dispute.tripId);
  const analysis = analyzeCancellationResponses(dispute.responses);
  return (
    <Link href={`/admin/disputes/${dispute.id}`} className="block rounded-lg border border-slate-200 bg-white p-4 shadow-sm transition hover:border-slate-300 hover:shadow-md">
      <div className="flex flex-wrap items-start justify-between gap-3"><p className="font-semibold text-ivogo-black">{formatType(dispute.type)}</p><AdminStatusBadge status={dispute.status} /></div>
      <div className="mt-4 flex items-start gap-3">
        <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-slate-600"><Route className="size-5" aria-hidden="true" /></span>
        <div><p className="font-semibold text-slate-700">{trip ? `${trip.fromCity} → ${trip.toCity}` : dispute.tripId}</p><p className="mt-1 text-sm text-slate-500">Ouvert par {dispute.openedByName}</p></div>
      </div>
      <div className="mt-4 flex flex-wrap items-center gap-4 border-t border-slate-100 pt-3 text-xs text-slate-500">
        <span className="flex items-center gap-1"><MessageSquareText className="size-3.5" aria-hidden="true" />{dispute.responses.length} réponse{dispute.responses.length > 1 ? "s" : ""}</span>
        <span>Suggestion : <strong className="text-slate-700">{analysis.suggestedStatus.replaceAll("_", " ")}</strong></span>
        <ArrowRight className="ml-auto size-4 text-slate-400" aria-hidden="true" />
      </div>
    </Link>
  );
}

function formatType(value: string) { return value.toLowerCase().replaceAll("_", " ").replace(/^./, (letter) => letter.toUpperCase()); }
