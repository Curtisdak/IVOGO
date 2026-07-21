"use client";

import { CalendarDays, Flag, Route, UserRound } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";

import { MobileHeader } from "@/components/layout/mobile-header";
import { MobileShell } from "@/components/layout/mobile-shell";
import { EmptyState } from "@/components/shared/empty-state";
import { MotionSection } from "@/components/shared/motion-section";
import { buttonVariants } from "@/components/ui/button";
import { ReportStatusBadge } from "@/features/reports/components/report-status-badge";
import { ReportTimeline } from "@/features/reports/components/report-timeline";
import { getReportCategory } from "@/features/reports/lib/report-categories";
import { getReportPriorityLabel } from "@/features/reports/lib/report-status";
import { readReportById } from "@/features/reports/lib/report-storage";
import type { Report } from "@/features/reports/types";
import { cn } from "@/lib/utils";

export function ReportDetailView({ reportId }: { reportId: string }) {
  const [ready, setReady] = useState(false);
  const [report, setReport] = useState<Report | null>(null);

  useEffect(() => {
    const timeoutId = window.setTimeout(() => {
      setReport(readReportById(reportId));
      setReady(true);
    }, 0);

    return () => window.clearTimeout(timeoutId);
  }, [reportId]);

  if (!ready) {
    return (
      <MobileShell>
        <MobileHeader backHref="/reports" title="Détail du signalement" />
        <div className="px-5 py-8 text-sm text-slate-500">Chargement du dossier...</div>
      </MobileShell>
    );
  }

  if (!report) {
    return (
      <MobileShell>
        <MobileHeader backHref="/reports" title="Détail du signalement" />
        <div className="space-y-4 px-5 py-8">
          <EmptyState
            title="Signalement introuvable"
            description="Ce dossier n'existe pas ou n'est plus disponible sur cet appareil."
            Icon={Flag}
          />
          <BackToReportsLink />
        </div>
      </MobileShell>
    );
  }

  const category = getReportCategory(report.category);

  return (
    <MobileShell>
      <MobileHeader backHref="/reports" title="Détail du signalement" />
      <div className="space-y-5 px-5 pb-8 pt-5">
        <MotionSection>
          <section className="rounded-lg bg-ivogo-black p-5 text-white">
            <div className="flex items-start justify-between gap-3">
              <span className="flex size-11 items-center justify-center rounded-lg bg-ivogo-orange text-ivogo-black">
                <Flag className="size-5" aria-hidden="true" />
              </span>
              <ReportStatusBadge status={report.status} />
            </div>
            <p className="mt-5 text-sm font-semibold text-orange-300">{category.label}</p>
            <h1 className="mt-2 text-2xl font-semibold leading-8">{report.title}</h1>
          </section>
        </MotionSection>

        <MotionSection delay={0.08}>
          <section className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
            <div className="grid grid-cols-2 gap-3 border-b border-slate-100 pb-4 text-sm">
              <DetailItem
                Icon={CalendarDays}
                label="Créé le"
                value={formatReportDate(report.createdAt)}
              />
              <DetailItem
                Icon={Flag}
                label="Priorité"
                value={getReportPriorityLabel(report.priority)}
              />
            </div>
            <h2 className="mt-4 font-semibold text-ivogo-black">Description</h2>
            <p className="mt-2 whitespace-pre-wrap text-sm leading-6 text-slate-600">
              {report.description}
            </p>
            {report.reportedUserName ? (
              <div className="mt-4 flex items-center gap-2 border-t border-slate-100 pt-4 text-sm text-slate-600">
                <UserRound className="size-4 text-slate-400" aria-hidden="true" />
                Personne concernée : {report.reportedUserName}
              </div>
            ) : null}
          </section>
        </MotionSection>

        {report.tripId ? (
          <MotionSection delay={0.14}>
            <Link
              href={`/trips/${report.tripId}`}
              className="flex items-center gap-3 rounded-lg border border-slate-200 bg-white p-4 shadow-sm"
            >
              <span className="flex size-10 items-center justify-center rounded-lg bg-green-50 text-ivogo-green">
                <Route className="size-5" aria-hidden="true" />
              </span>
              <span>
                <span className="block font-semibold text-ivogo-black">Trajet associé</span>
                <span className="mt-1 block text-sm text-slate-500">{report.tripId}</span>
              </span>
            </Link>
          </MotionSection>
        ) : null}

        <MotionSection delay={0.2}>
          <ReportTimeline status={report.status} />
        </MotionSection>

        <MotionSection delay={0.28}>
          <BackToReportsLink />
        </MotionSection>
      </div>
    </MobileShell>
  );
}

function DetailItem({
  Icon,
  label,
  value,
}: {
  Icon: typeof Flag;
  label: string;
  value: string;
}) {
  return (
    <div>
      <span className="flex items-center gap-1.5 text-xs text-slate-500">
        <Icon className="size-3.5" aria-hidden="true" />
        {label}
      </span>
      <span className="mt-1 block font-semibold text-slate-700">{value}</span>
    </div>
  );
}

function BackToReportsLink() {
  return (
    <Link
      href="/reports"
      className={cn(
        buttonVariants({ size: "lg" }),
        "w-full bg-ivogo-green text-white hover:bg-green-600"
      )}
    >
      Retour aux signalements
    </Link>
  );
}

function formatReportDate(value: string) {
  return new Intl.DateTimeFormat("fr-CI", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(new Date(value));
}
