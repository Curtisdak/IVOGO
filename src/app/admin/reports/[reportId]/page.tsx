"use client";

import { ArrowLeft, Flag, Route, UserRound } from "lucide-react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";

import { Button, buttonVariants } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { AdminEmptyState } from "@/features/admin/components/admin-empty-state";
import { AdminSectionHeader } from "@/features/admin/components/admin-section-header";
import { AdminShell } from "@/features/admin/components/admin-shell";
import { AdminStatusBadge } from "@/features/admin/components/admin-status-badge";
import { AdminTimeline } from "@/features/admin/components/admin-timeline";
import { decideReport } from "@/features/admin/lib/admin-actions";
import { readAdminActions } from "@/features/admin/lib/admin-storage";
import { getReportCategory } from "@/features/reports/lib/report-categories";
import { getReportPriorityLabel } from "@/features/reports/lib/report-status";
import { readReportById } from "@/features/reports/lib/report-storage";
import type { Report, ReportStatus } from "@/features/reports/types";
import { cn } from "@/lib/utils";

export default function AdminReportDetailPage() {
  const { reportId } = useParams<{ reportId: string }>();
  const [report, setReport] = useState<Report | null>(null);
  const [status, setStatus] = useState<ReportStatus>("UNDER_REVIEW");
  const [note, setNote] = useState("");
  const [ready, setReady] = useState(false);
  const [saved, setSaved] = useState(false);
  useEffect(() => { const timeoutId = window.setTimeout(() => { const next = readReportById(reportId); setReport(next); if (next) setStatus(next.status); setReady(true); }, 0); return () => window.clearTimeout(timeoutId); }, [reportId]);
  function save() { decideReport({ reportId, status, note: note.trim() || undefined }); setReport(readReportById(reportId)); setSaved(true); }
  const actions = ready ? readAdminActions().filter((action) => action.targetType === "REPORT" && action.targetId === reportId) : [];
  return (
    <AdminShell>
      <div className="space-y-6">
        <Link href="/admin/reports" className={cn(buttonVariants({ variant: "ghost", size: "sm" }))}><ArrowLeft className="size-4" aria-hidden="true" />Retour aux signalements</Link>
        {!ready ? <p className="text-sm text-slate-500">Chargement du signalement...</p> : !report ? <AdminEmptyState title="Signalement introuvable" description="Ce signalement n’existe pas ou n’est plus disponible." Icon={Flag} /> : (
          <>
            <AdminSectionHeader title={report.title} description={getReportCategory(report.category).label} action={<AdminStatusBadge status={report.status} />} />
            {saved ? <p className="rounded-lg border border-green-200 bg-green-50 p-3 text-sm font-semibold text-green-700">Décision enregistrée dans l’audit local.</p> : null}
            <div className="grid gap-6 xl:grid-cols-[1fr_380px]">
              <div className="space-y-6">
                <section className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
                  <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4"><Info label="Déclaré par" value={report.userName} /><Info label="Priorité" value={getReportPriorityLabel(report.priority)} /><Info label="Source" value={formatValue(report.source)} /><Info label="Créé le" value={formatDate(report.createdAt)} /></div>
                  <h2 className="mt-6 font-semibold text-ivogo-black">Description</h2><p className="mt-2 whitespace-pre-wrap text-sm leading-6 text-slate-600">{report.description}</p>
                  <div className="mt-5 flex flex-wrap gap-3 border-t border-slate-100 pt-4 text-sm text-slate-600">{report.reportedUserName ? <span className="flex items-center gap-2"><UserRound className="size-4" aria-hidden="true" />Personne signalée : {report.reportedUserName}</span> : null}{report.tripId ? <Link href={`/admin/trips/${report.tripId}`} className="flex items-center gap-2 font-semibold text-ivogo-green"><Route className="size-4" aria-hidden="true" />Trajet {report.tripId}</Link> : null}</div>
                </section>
                <AdminTimeline events={[{ label: "Signalement envoyé", date: report.createdAt, complete: true }, ...actions.map((action) => ({ label: formatValue(action.actionType), date: action.createdAt, complete: true })), { label: "Décision finale", complete: report.status === "RESOLVED" || report.status === "REJECTED" }]} />
              </div>
              <section className="h-fit rounded-lg border border-slate-200 bg-white p-4 shadow-sm xl:sticky xl:top-6">
                <h2 className="font-semibold text-ivogo-black">Mettre à jour le dossier</h2>
                <div className="mt-4 grid gap-2">{(["UNDER_REVIEW", "RESOLVED", "REJECTED"] as ReportStatus[]).map((value) => <Button key={value} type="button" variant={status === value ? "default" : "outline"} onClick={() => setStatus(value)} className={status === value ? "bg-ivogo-black text-white" : ""}>{formatValue(value)}</Button>)}</div>
                <div className="mt-4 space-y-2"><Label htmlFor="reportAdminNote">Note administrateur</Label><Textarea id="reportAdminNote" value={note} onChange={(event) => setNote(event.target.value)} className="min-h-28" placeholder="Motif et éléments vérifiés" /></div>
                <Button type="button" size="lg" onClick={save} className="mt-4 w-full bg-ivogo-green text-white hover:bg-green-700">Enregistrer la décision</Button>
                <p className="mt-4 text-xs leading-5 text-slate-500">En production, la décision doit conserver l’identifiant admin, la date et le motif.</p>
              </section>
            </div>
          </>
        )}
      </div>
    </AdminShell>
  );
}

function Info({ label, value }: { label: string; value: string }) { return <div><p className="text-xs font-medium uppercase text-slate-400">{label}</p><p className="mt-1 text-sm font-semibold text-slate-700">{value}</p></div>; }
function formatValue(value: string) { return value.toLowerCase().replaceAll("_", " ").replace(/^./, (letter) => letter.toUpperCase()); }
function formatDate(value: string) { return new Intl.DateTimeFormat("fr-CI", { dateStyle: "medium", timeStyle: "short" }).format(new Date(value)); }
