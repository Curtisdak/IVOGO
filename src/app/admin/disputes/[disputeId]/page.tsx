"use client";

import { ArrowLeft, CalendarDays, MessageSquareText, Route, UserRound } from "lucide-react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";

import { buttonVariants } from "@/components/ui/button";
import { AdminEmptyState } from "@/features/admin/components/admin-empty-state";
import { CreditDecisionCard } from "@/features/admin/components/credit-decision-card";
import { DisputeResponseSummary } from "@/features/admin/components/dispute-response-summary";
import { AdminSectionHeader } from "@/features/admin/components/admin-section-header";
import { AdminShell } from "@/features/admin/components/admin-shell";
import { AdminStatusBadge } from "@/features/admin/components/admin-status-badge";
import { AdminWarningCard } from "@/features/admin/components/admin-warning-card";
import { decideDispute } from "@/features/admin/lib/admin-actions";
import { analyzeCancellationResponses } from "@/features/disputes/lib/cancellation-confirmation";
import { readDisputeById } from "@/features/disputes/lib/dispute-storage";
import type { Dispute, DisputeStatus } from "@/features/disputes/types";
import { findTripById } from "@/features/trips/mock-trips";
import { cn } from "@/lib/utils";

export default function AdminDisputeDetailPage() {
  const { disputeId } = useParams<{ disputeId: string }>();
  const [dispute, setDispute] = useState<Dispute | null>(null);
  const [ready, setReady] = useState(false);
  const [success, setSuccess] = useState<string | null>(null);
  useEffect(() => { const timeoutId = window.setTimeout(() => { setDispute(readDisputeById(disputeId)); setReady(true); }, 0); return () => window.clearTimeout(timeoutId); }, [disputeId]);
  function decide(status: Extract<DisputeStatus, "CREDIT_APPROVED" | "CREDIT_REJECTED" | "UNDER_REVIEW">, note?: string) { decideDispute({ disputeId, status, note }); setDispute(readDisputeById(disputeId)); setSuccess("Décision enregistrée dans l’audit local."); }
  const trip = dispute ? findTripById(dispute.tripId) : undefined;
  const analysis = dispute ? analyzeCancellationResponses(dispute.responses) : null;
  return (
    <AdminShell>
      <div className="space-y-6">
        <Link href="/admin/disputes" className={cn(buttonVariants({ variant: "ghost", size: "sm" }))}><ArrowLeft className="size-4" aria-hidden="true" />Retour aux litiges</Link>
        {!ready ? <p className="text-sm text-slate-500">Chargement du litige...</p> : !dispute ? <AdminEmptyState title="Litige introuvable" description="Ce litige n’existe pas dans les données locales." /> : (
          <>
            <AdminSectionHeader title={formatValue(dispute.type)} description={trip ? `${trip.fromCity} → ${trip.toCity}` : dispute.tripId} action={<AdminStatusBadge status={dispute.status} />} />
            {success ? <p className="rounded-lg border border-green-200 bg-green-50 p-3 text-sm font-semibold text-green-700">{success}</p> : null}
            <div className="grid gap-6 xl:grid-cols-[1fr_380px]">
              <div className="space-y-6">
                <section className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
                  <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4"><Info Icon={Route} label="Trajet" value={dispute.tripId} /><Info Icon={CalendarDays} label="Date" value={trip?.departureDate ?? formatDate(dispute.createdAt)} /><Info Icon={UserRound} label="Conducteur / ouvert par" value={trip ? `${trip.driver.firstName} ${trip.driver.lastInitial ?? ""}` : dispute.openedByName} /><Info Icon={MessageSquareText} label="Réponses" value={String(dispute.responses.length)} /></div>
                </section>
                <DisputeResponseSummary responses={dispute.responses} />
                {analysis?.suggestedStatus === "UNDER_REVIEW" ? <AdminWarningCard title="Vérification manuelle">Les réponses sont contradictoires ou incertaines. Ce dossier doit être examiné manuellement.</AdminWarningCard> : null}
                <section className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
                  <div className="flex flex-wrap items-center justify-between gap-3"><h2 className="font-semibold text-ivogo-black">Réponses des voyageurs</h2>{analysis ? <AdminStatusBadge status={analysis.suggestedStatus} /> : null}</div>
                  {analysis ? <p className="mt-2 text-sm leading-6 text-slate-500">Suggestion : {analysis.reason}</p> : null}
                  <div className="mt-4 divide-y divide-slate-100">{dispute.responses.length === 0 ? <p className="text-sm text-slate-500">Aucune réponse reçue.</p> : dispute.responses.map((response) => <div key={response.id} className="py-3 first:pt-0 last:pb-0"><div className="flex flex-wrap items-center justify-between gap-2"><p className="text-sm font-semibold text-ivogo-black">{response.userName}</p><AdminStatusBadge status={response.answer} /></div><p className="mt-1 text-sm text-slate-600">{formatValue(response.answer)}</p>{response.comment ? <p className="mt-2 text-sm leading-6 text-slate-500">{response.comment}</p> : null}<p className="mt-2 text-xs text-slate-400">{formatDate(response.createdAt)}</p></div>)}</div>
                </section>
              </div>
              <div className="h-fit space-y-4 xl:sticky xl:top-6">
                <CreditDecisionCard onDecision={decide} />
                <AdminWarningCard title="Règle QR">Après le premier scan QR, le trajet est considéré comme commencé. Aucun crédit automatique ne doit être créé.</AdminWarningCard>
              </div>
            </div>
          </>
        )}
      </div>
    </AdminShell>
  );
}

function Info({ Icon, label, value }: { Icon: typeof Route; label: string; value: string }) { return <div><p className="flex items-center gap-1.5 text-xs font-medium uppercase text-slate-400"><Icon className="size-3.5" aria-hidden="true" />{label}</p><p className="mt-1 text-sm font-semibold text-slate-700">{value}</p></div>; }
function formatValue(value: string) { return value.toLowerCase().replaceAll("_", " ").replace(/^./, (letter) => letter.toUpperCase()); }
function formatDate(value: string) { return new Intl.DateTimeFormat("fr-CI", { dateStyle: "medium", timeStyle: "short" }).format(new Date(value)); }
