"use client";

import {
  Activity,
  BadgeCheck,
  BellRing,
  Car,
  CircleDollarSign,
  Flag,
  MessageSquareWarning,
  Route,
  Star,
  TicketCheck,
  Users,
} from "lucide-react";
import { useEffect, useState } from "react";

import { AdminActionCard } from "@/features/admin/components/admin-action-card";
import { AdminSectionHeader } from "@/features/admin/components/admin-section-header";
import { AdminShell } from "@/features/admin/components/admin-shell";
import { AdminStatCard } from "@/features/admin/components/admin-stat-card";
import { AdminWarningCard } from "@/features/admin/components/admin-warning-card";
import { calculateAdminMetrics } from "@/features/admin/lib/admin-metrics";
import { readAdminActions } from "@/features/admin/lib/admin-storage";
import type { AdminAction, AdminMetrics } from "@/features/admin/types";

export default function AdminDashboardPage() {
  const [metrics, setMetrics] = useState<AdminMetrics | null>(null);
  const [actions, setActions] = useState<AdminAction[]>([]);

  useEffect(() => {
    const timeoutId = window.setTimeout(() => {
      setMetrics(calculateAdminMetrics());
      setActions(readAdminActions().slice(0, 5));
    }, 0);
    return () => window.clearTimeout(timeoutId);
  }, []);

  return (
    <AdminShell>
      <div className="space-y-6">
        <AdminSectionHeader title="Dashboard" description="Vue opérationnelle de la plateforme IvoGo et des décisions qui demandent une intervention." />

        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
          <AdminStatCard label="Réservations aujourd’hui" value={metrics?.reservationsToday ?? "—"} Icon={TicketCheck} />
          <AdminStatCard label="Trajets publiés" value={metrics?.publishedTrips ?? "—"} Icon={Route} />
          <AdminStatCard label="Conducteurs en attente" value={metrics?.pendingDrivers ?? "—"} Icon={Car} />
          <AdminStatCard label="Signalements ouverts" value={metrics?.openReports ?? "—"} Icon={Flag} />
          <AdminStatCard label="Litiges en cours" value={metrics?.activeDisputes ?? "—"} Icon={MessageSquareWarning} />
          <AdminStatCard label="Crédit IvoGo à valider" value={metrics?.creditDecisionsPending ?? "—"} Icon={CircleDollarSign} />
          <AdminStatCard label="Avis à modérer" value={metrics?.reviewsToModerate ?? "—"} Icon={Star} />
          <AdminStatCard label="Utilisateurs actifs" value={metrics?.activeUsers ?? "—"} Icon={Users} />
        </div>

        <section>
          <h2 className="mb-3 text-lg font-semibold text-ivogo-black">Actions urgentes</h2>
          <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-4">
            <AdminActionCard href="/admin/drivers" title="Conducteurs à vérifier" description="Examiner les pièces et véhicules soumis." count={metrics?.pendingDrivers} Icon={BadgeCheck} />
            <AdminActionCard href="/admin/reports" title="Signalements à traiter" description="Prioriser les incidents ouverts ou urgents." count={metrics?.openReports} Icon={Flag} />
            <AdminActionCard href="/admin/disputes" title="Litiges à décider" description="Comparer les réponses avant toute décision de crédit." count={metrics?.activeDisputes} Icon={MessageSquareWarning} />
            <AdminActionCard href="/admin/notifications" title="Envoyer une notification" description="Informer un client, un conducteur ou une audience." Icon={BellRing} />
          </div>
        </section>

        <div className="grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
          <section className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
            <div className="flex items-center gap-2">
              <Activity className="size-5 text-ivogo-green" aria-hidden="true" />
              <h2 className="font-semibold text-ivogo-black">Activité récente</h2>
            </div>
            <div className="mt-4 divide-y divide-slate-100">
              {actions.length > 0 ? actions.map((action) => (
                <div key={action.id} className="py-3 first:pt-0 last:pb-0">
                  <p className="text-sm font-semibold text-slate-700">{formatAction(action.actionType)}</p>
                  <p className="mt-1 text-xs text-slate-500">{action.targetType} · {action.targetId} · {formatDate(action.createdAt)}</p>
                </div>
              )) : (
                <div className="space-y-3 text-sm text-slate-600">
                  <p>12 nouvelles réservations enregistrées aujourd’hui.</p>
                  <p>Un signalement urgent attend une première vérification.</p>
                  <p>Deux demandes conducteur sont prêtes à être examinées.</p>
                </div>
              )}
            </div>
          </section>

          <AdminWarningCard title="Règles importantes">
            <ul className="space-y-2">
              <li>Ne jamais accorder de Crédit IvoGo sans vérification.</li>
              <li>Après le premier scan QR, pas de crédit automatique.</li>
              <li>Les décisions admin doivent être auditées en production.</li>
            </ul>
          </AdminWarningCard>
        </div>
      </div>
    </AdminShell>
  );
}

function formatAction(value: string) {
  return value.toLowerCase().replaceAll("_", " ").replace(/^./, (letter) => letter.toUpperCase());
}

function formatDate(value: string) {
  return new Intl.DateTimeFormat("fr-CI", { dateStyle: "medium", timeStyle: "short" }).format(new Date(value));
}
