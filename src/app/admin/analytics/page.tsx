"use client";

import {
  BadgeCheck,
  Banknote,
  Car,
  Flag,
  MessageSquareWarning,
  QrCode,
  Route,
  TicketCheck,
  Users,
  type LucideIcon,
} from "lucide-react";
import { useEffect, useMemo, useState } from "react";

import { AdminEmptyState } from "@/features/admin/components/admin-empty-state";
import { AdminSearchFilter } from "@/features/admin/components/admin-search-filter";
import { AdminSectionHeader } from "@/features/admin/components/admin-section-header";
import { AdminShell } from "@/features/admin/components/admin-shell";
import { AdminStatCard } from "@/features/admin/components/admin-stat-card";
import { calculateAdminMetrics } from "@/features/admin/lib/admin-metrics";
import { matchesAdminSearch } from "@/features/admin/lib/admin-search";
import type { AdminMetrics } from "@/features/admin/types";

type AnalyticsCategory = "ALL" | "GROWTH" | "OPERATIONS" | "REVENUE" | "SAFETY";
type AnalyticsPeriod = "7D" | "30D" | "90D" | "ALL";
type MetricDefinition = {
  label: string;
  value: number;
  category: Exclude<AnalyticsCategory, "ALL">;
  Icon: LucideIcon;
  periodSensitive?: boolean;
  currency?: boolean;
};

const periodFactors: Record<AnalyticsPeriod, number> = {
  "7D": 0.12,
  "30D": 0.35,
  "90D": 0.72,
  ALL: 1,
};

const periodLabels: Record<AnalyticsPeriod, string> = {
  "7D": "7 derniers jours",
  "30D": "30 derniers jours",
  "90D": "90 derniers jours",
  ALL: "Tout l’historique",
};

export default function AdminAnalyticsPage() {
  const [metrics, setMetrics] = useState<AdminMetrics | null>(null);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState<AnalyticsCategory>("ALL");
  const [period, setPeriod] = useState<AnalyticsPeriod>("30D");

  useEffect(() => {
    const timeoutId = window.setTimeout(
      () => setMetrics(calculateAdminMetrics()),
      0
    );
    return () => window.clearTimeout(timeoutId);
  }, []);

  const definitions = useMemo<MetricDefinition[]>(() => {
    if (!metrics) return [];
    return [
      { label: "Total utilisateurs", value: metrics.totalUsers, category: "GROWTH", Icon: Users },
      { label: "Total conducteurs", value: metrics.totalDrivers, category: "GROWTH", Icon: Car },
      { label: "Conducteurs vérifiés", value: metrics.verifiedDrivers, category: "GROWTH", Icon: BadgeCheck },
      { label: "Trajets publiés", value: metrics.publishedTrips, category: "OPERATIONS", Icon: Route, periodSensitive: true },
      { label: "Trajets terminés", value: metrics.completedTrips, category: "OPERATIONS", Icon: Route, periodSensitive: true },
      { label: "Réservations", value: metrics.totalReservations, category: "OPERATIONS", Icon: TicketCheck, periodSensitive: true },
      { label: "Scans QR", value: metrics.qrScans, category: "OPERATIONS", Icon: QrCode, periodSensitive: true },
      { label: "Frais générés", value: metrics.reservationFeesGenerated, category: "REVENUE", Icon: Banknote, periodSensitive: true, currency: true },
      { label: "Frais moyens", value: metrics.averageReservationFee, category: "REVENUE", Icon: Banknote, currency: true },
      { label: "Crédit accordé", value: metrics.creditGranted, category: "REVENUE", Icon: Banknote, periodSensitive: true, currency: true },
      { label: "Signalements ouverts", value: metrics.reportsOpened, category: "SAFETY", Icon: Flag, periodSensitive: true },
      { label: "Litiges ouverts", value: metrics.disputesOpened, category: "SAFETY", Icon: MessageSquareWarning, periodSensitive: true },
    ];
  }, [metrics]);

  const visibleMetrics = useMemo(
    () =>
      definitions
        .filter(
          (metric) =>
            (category === "ALL" || metric.category === category) &&
            matchesAdminSearch(search, [metric.label, metric.category])
        )
        .map((metric) => ({
          ...metric,
          displayedValue: metric.periodSensitive
            ? Math.round(metric.value * periodFactors[period])
            : metric.value,
        })),
    [category, definitions, period, search]
  );

  const periodMetrics = useMemo(() => {
    const factor = periodFactors[period];
    return {
      verifiedDrivers: metrics?.verifiedDrivers ?? 0,
      totalDrivers: metrics?.totalDrivers ?? 1,
      completedTrips: Math.round((metrics?.completedTrips ?? 0) * factor),
      reservations: Math.round((metrics?.totalReservations ?? 0) * factor),
      safety: Math.round(
        ((metrics?.reportsOpened ?? 0) + (metrics?.disputesOpened ?? 0)) * factor
      ),
    };
  }, [metrics, period]);

  return (
    <AdminShell>
      <div className="space-y-6">
        <AdminSectionHeader
          title="Analytics"
          description="Analysez l’activité par période et catégorie à partir des données locales de démonstration."
        />

        <AdminSearchFilter
          search={search}
          onSearchChange={setSearch}
          placeholder="Rechercher un indicateur"
          filters={[
            {
              label: "Catégorie",
              value: category,
              onChange: (value) => setCategory(value as AnalyticsCategory),
              options: [
                { value: "ALL", label: "Toutes les catégories" },
                { value: "GROWTH", label: "Croissance" },
                { value: "OPERATIONS", label: "Opérations" },
                { value: "REVENUE", label: "Revenus" },
                { value: "SAFETY", label: "Confiance et sécurité" },
              ],
            },
            {
              label: "Période",
              value: period,
              onChange: (value) => setPeriod(value as AnalyticsPeriod),
              options: [
                { value: "7D", label: "7 derniers jours" },
                { value: "30D", label: "30 derniers jours" },
                { value: "90D", label: "90 derniers jours" },
                { value: "ALL", label: "Tout l’historique" },
              ],
            },
          ]}
        />

        <div className="flex flex-wrap items-center justify-between gap-2 text-sm text-slate-500">
          <p>{visibleMetrics.length} indicateur{visibleMetrics.length > 1 ? "s" : ""}</p>
          <p>Période : <strong className="text-slate-700">{periodLabels[period]}</strong></p>
        </div>

        {visibleMetrics.length === 0 ? (
          <AdminEmptyState
            title="Aucun indicateur"
            description="Aucun indicateur ne correspond à cette recherche et ces filtres."
            Icon={TicketCheck}
          />
        ) : (
          <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
            {visibleMetrics.map((metric) => (
              <AdminStatCard
                key={metric.label}
                label={metric.label}
                value={
                  metric.currency
                    ? `${formatNumber(metric.displayedValue)} FCFA`
                    : formatNumber(metric.displayedValue)
                }
                detail={
                  metric.periodSensitive
                    ? periodLabels[period]
                    : "Valeur totale actuelle"
                }
                Icon={metric.Icon}
              />
            ))}
          </div>
        )}

        <section className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="font-semibold text-ivogo-black">Activité opérationnelle</h2>
            <span className="text-xs font-medium text-slate-500">{periodLabels[period]}</span>
          </div>
          <div className="mt-5 space-y-4">
            <MetricBar label="Conducteurs vérifiés" value={periodMetrics.verifiedDrivers} max={periodMetrics.totalDrivers} color="bg-ivogo-green" />
            <MetricBar label="Trajets terminés" value={periodMetrics.completedTrips} max={Math.max(periodMetrics.completedTrips, 1500 * periodFactors[period])} color="bg-ivogo-orange" />
            <MetricBar label="Réservations" value={periodMetrics.reservations} max={6000 * periodFactors[period]} color="bg-ivogo-black" />
            <MetricBar label="Dossiers sécurité ouverts" value={periodMetrics.safety} max={30 * periodFactors[period]} color="bg-red-500" />
          </div>
        </section>

        <p className="text-xs leading-5 text-slate-500">
          Les périodes sont des projections locales pour la démonstration. En production, ces agrégats devront être calculés côté serveur à partir d’événements datés.
        </p>
      </div>
    </AdminShell>
  );
}

function MetricBar({ label, value, max, color }: { label: string; value: number; max: number; color: string }) {
  const percentage = Math.min(100, Math.round((value / Math.max(max, 1)) * 100));
  return (
    <div>
      <div className="mb-2 flex justify-between gap-3 text-sm"><span className="font-medium text-slate-700">{label}</span><span className="text-slate-500">{formatNumber(value)}</span></div>
      <div className="h-2 overflow-hidden rounded-full bg-slate-100"><div className={`h-full ${color}`} style={{ width: `${percentage}%` }} /></div>
    </div>
  );
}

function formatNumber(value: number) {
  return new Intl.NumberFormat("fr-CI").format(value);
}
