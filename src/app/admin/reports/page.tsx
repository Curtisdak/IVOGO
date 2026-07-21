"use client";

import { Flag } from "lucide-react";
import { useEffect, useMemo, useState } from "react";

import { AdminEmptyState } from "@/features/admin/components/admin-empty-state";
import { AdminSearchFilter } from "@/features/admin/components/admin-search-filter";
import { ReportAdminCard } from "@/features/admin/components/report-admin-card";
import { AdminSectionHeader } from "@/features/admin/components/admin-section-header";
import { AdminShell } from "@/features/admin/components/admin-shell";
import { matchesAdminSearch } from "@/features/admin/lib/admin-search";
import { readReports } from "@/features/reports/lib/report-storage";
import type { Report, ReportPriority, ReportStatus } from "@/features/reports/types";

type Filter = "ALL" | ReportStatus;
export default function AdminReportsPage() {
  const [reports, setReports] = useState<Report[]>([]);
  const [filter, setFilter] = useState<Filter>("ALL");
  const [priority, setPriority] = useState<ReportPriority | "ALL">("ALL");
  const [search, setSearch] = useState("");
  const [ready, setReady] = useState(false);
  useEffect(() => { const timeoutId = window.setTimeout(() => { setReports(readReports()); setReady(true); }, 0); return () => window.clearTimeout(timeoutId); }, []);
  const filtered = useMemo(() => reports.filter((report) =>
    (filter === "ALL" || report.status === filter) &&
    (priority === "ALL" || report.priority === priority) &&
    matchesAdminSearch(search, [report.id, report.title, report.description, report.userName, report.reportedUserName, report.tripId, report.category, report.source])
  ), [filter, priority, reports, search]);
  return (
    <AdminShell>
      <div className="space-y-6">
        <AdminSectionHeader title="Signalements" description="Les signalements aident à protéger la communauté IvoGo. Examinez les faits avant de mettre à jour un statut." />
        <AdminSearchFilter search={search} onSearchChange={setSearch} placeholder="Titre, personne, trajet ou catégorie" filters={[
          { label: "Statut", value: filter, onChange: (value) => setFilter(value as Filter), options: [{ value: "ALL", label: "Tous les statuts" }, { value: "OPEN", label: "Ouverts" }, { value: "UNDER_REVIEW", label: "En examen" }, { value: "RESOLVED", label: "Résolus" }, { value: "REJECTED", label: "Rejetés" }] },
          { label: "Priorité", value: priority, onChange: (value) => setPriority(value as ReportPriority | "ALL"), options: [{ value: "ALL", label: "Toutes les priorités" }, { value: "HIGH", label: "Haute" }, { value: "MEDIUM", label: "Moyenne" }, { value: "LOW", label: "Basse" }] },
        ]} />
        {!ready ? <p className="text-sm text-slate-500">Chargement des signalements...</p> : filtered.length === 0 ? <AdminEmptyState title="Aucun signalement" description="Aucun dossier ne correspond à ce filtre." Icon={Flag} /> : <div className="grid gap-3 xl:grid-cols-2">{filtered.map((report) => <ReportAdminCard key={report.id} report={report} />)}</div>}
      </div>
    </AdminShell>
  );
}
