"use client";

import { ArrowRight, Flag, Scale } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";

import { MobileHeader } from "@/components/layout/mobile-header";
import { MobileShell } from "@/components/layout/mobile-shell";
import { MotionSection } from "@/components/shared/motion-section";
import { buttonVariants } from "@/components/ui/button";
import { ReportCard } from "@/features/reports/components/report-card";
import { ReportEmptyState } from "@/features/reports/components/report-empty-state";
import { ReportSafetyNote } from "@/features/reports/components/report-safety-note";
import { readReports } from "@/features/reports/lib/report-storage";
import type { Report } from "@/features/reports/types";
import { cn } from "@/lib/utils";

export function ReportsCenterView() {
  const [ready, setReady] = useState(false);
  const [reports, setReports] = useState<Report[]>([]);

  useEffect(() => {
    const timeoutId = window.setTimeout(() => {
      setReports(readReports());
      setReady(true);
    }, 0);

    return () => window.clearTimeout(timeoutId);
  }, []);

  return (
    <MobileShell>
      <MobileHeader backHref="/profile" title="Signalements et litiges" />
      <div className="min-w-0 space-y-5 px-5 pb-8 pt-5">
        <MotionSection>
          <p className="text-sm font-semibold text-ivogo-orange">Aide et sécurité</p>
          <h1 className="mt-2 text-3xl font-semibold leading-9 text-ivogo-black">
            Signalements et litiges
          </h1>
          <p className="mt-3 text-sm leading-6 text-slate-500">
            Signalez un problème ou suivez vos demandes.
          </p>
        </MotionSection>

        <MotionSection delay={0.08} className="grid gap-2">
          <Link
            href="/reports/new"
            className={cn(
              buttonVariants({ size: "lg" }),
              "w-full bg-ivogo-orange text-ivogo-black hover:bg-orange-400"
            )}
          >
            <Flag className="size-5" aria-hidden="true" />
            Signaler un problème
          </Link>
          <Link
            href="/disputes"
            className="flex items-center gap-3 rounded-lg border border-slate-200 bg-white p-4 shadow-sm"
          >
            <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-green-50 text-ivogo-green">
              <Scale className="size-5" aria-hidden="true" />
            </span>
            <span className="min-w-0 flex-1">
              <span className="block font-semibold text-ivogo-black">Voir les litiges</span>
              <span className="mt-1 block text-sm text-slate-500">
                Cas nécessitant une vérification
              </span>
            </span>
            <ArrowRight className="size-5 shrink-0 text-slate-400" aria-hidden="true" />
          </Link>
        </MotionSection>

        <MotionSection delay={0.16}>
          <ReportSafetyNote />
        </MotionSection>

        <MotionSection delay={0.24} className="min-w-0">
          <div className="mb-3 flex items-center justify-between gap-3">
            <h2 className="text-lg font-semibold text-ivogo-black">Mes signalements</h2>
            {ready ? (
              <span className="text-sm font-semibold text-slate-500">{reports.length}</span>
            ) : null}
          </div>
          {!ready ? (
            <div className="rounded-lg border border-slate-200 bg-white p-5 text-sm text-slate-500">
              Chargement des signalements...
            </div>
          ) : reports.length === 0 ? (
            <ReportEmptyState />
          ) : (
            <div className="grid min-w-0 grid-cols-1 gap-3">
              {reports.map((report) => (
                <ReportCard key={report.id} report={report} />
              ))}
            </div>
          )}
        </MotionSection>
      </div>
    </MobileShell>
  );
}
