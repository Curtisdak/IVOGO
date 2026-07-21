"use client";

import { MessageSquareWarning } from "lucide-react";
import { useEffect, useMemo, useState } from "react";

import { AdminEmptyState } from "@/features/admin/components/admin-empty-state";
import { AdminSearchFilter } from "@/features/admin/components/admin-search-filter";
import { DisputeAdminCard } from "@/features/admin/components/dispute-admin-card";
import { AdminSectionHeader } from "@/features/admin/components/admin-section-header";
import { AdminShell } from "@/features/admin/components/admin-shell";
import { AdminWarningCard } from "@/features/admin/components/admin-warning-card";
import { matchesAdminSearch } from "@/features/admin/lib/admin-search";
import { readDisputes } from "@/features/disputes/lib/dispute-storage";
import type { Dispute, DisputeStatus, DisputeType } from "@/features/disputes/types";

export default function AdminDisputesPage() {
  const [disputes, setDisputes] = useState<Dispute[]>([]);
  const [filter, setFilter] = useState<DisputeStatus | "ALL">("ALL");
  const [type, setType] = useState<DisputeType | "ALL">("ALL");
  const [search, setSearch] = useState("");
  const [ready, setReady] = useState(false);
  useEffect(() => { const timeoutId = window.setTimeout(() => { setDisputes(readDisputes()); setReady(true); }, 0); return () => window.clearTimeout(timeoutId); }, []);
  const filtered = useMemo(() => disputes.filter((dispute) =>
    (filter === "ALL" || dispute.status === filter) &&
    (type === "ALL" || dispute.type === type) &&
    matchesAdminSearch(search, [dispute.id, dispute.tripId, dispute.bookingId, dispute.openedByName, dispute.type, ...dispute.responses.flatMap((response) => [response.userName, response.comment, response.answer])])
  ), [disputes, filter, search, type]);
  return (
    <AdminShell>
      <div className="space-y-6">
        <AdminSectionHeader title="Litiges" description="Comparez les réponses des voyageurs et vérifiez le trajet avant toute décision de Crédit IvoGo." />
        <AdminWarningCard>Le Crédit IvoGo ne doit jamais être accordé automatiquement sans vérification. Les réponses contradictoires exigent un examen manuel.</AdminWarningCard>
        <AdminSearchFilter search={search} onSearchChange={setSearch} placeholder="Utilisateur, trajet, réponse ou dossier" filters={[
          { label: "Statut", value: filter, onChange: (value) => setFilter(value as DisputeStatus | "ALL"), options: [{ value: "ALL", label: "Tous les statuts" }, { value: "PENDING_CONFIRMATION", label: "Confirmations attendues" }, { value: "UNDER_REVIEW", label: "En examen" }, { value: "CREDIT_APPROVED", label: "Crédit approuvé" }, { value: "CREDIT_REJECTED", label: "Crédit rejeté" }, { value: "RESOLVED", label: "Résolus" }] },
          { label: "Type", value: type, onChange: (value) => setType(value as DisputeType | "ALL"), options: [{ value: "ALL", label: "Tous les types" }, { value: "DRIVER_CANCELLATION", label: "Annulation conducteur" }, { value: "NO_SHOW", label: "Absence" }, { value: "PRICE_CHANGED", label: "Prix modifié" }, { value: "OTHER", label: "Autre" }] },
        ]} />
        {!ready ? <p className="text-sm text-slate-500">Chargement des litiges...</p> : filtered.length === 0 ? <AdminEmptyState title="Aucun litige" description="Aucun dossier ne correspond à ce filtre." Icon={MessageSquareWarning} /> : <div className="grid gap-3 xl:grid-cols-2">{filtered.map((dispute) => <DisputeAdminCard key={dispute.id} dispute={dispute} />)}</div>}
      </div>
    </AdminShell>
  );
}
