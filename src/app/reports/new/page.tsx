import { MobileHeader } from "@/components/layout/mobile-header";
import { MobileShell } from "@/components/layout/mobile-shell";
import { MotionSection } from "@/components/shared/motion-section";
import { ReportForm } from "@/features/reports/components/report-form";
import type { ReportSource } from "@/features/reports/types";

type NewReportPageProps = {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

export default async function NewReportPage({ searchParams }: NewReportPageProps) {
  const query = await searchParams;
  const source = normalizeSource(getFirstQueryValue(query.source));
  const tripId = getFirstQueryValue(query.tripId);

  return (
    <MobileShell>
      <MobileHeader backHref="/reports" title="Signaler un problème" />
      <div className="space-y-5 px-5 pb-8 pt-5">
        <MotionSection>
          <p className="text-sm font-semibold text-ivogo-orange">Aide et sécurité</p>
          <h1 className="mt-2 text-3xl font-semibold leading-9 text-ivogo-black">
            Signaler un problème
          </h1>
          <p className="mt-3 text-sm leading-6 text-slate-500">
            Expliquez simplement ce qui s&apos;est passé.
          </p>
        </MotionSection>
        <MotionSection delay={0.08}>
          <ReportForm source={source} tripId={tripId} />
        </MotionSection>
      </div>
    </MobileShell>
  );
}

function getFirstQueryValue(value: string | string[] | undefined) {
  return Array.isArray(value) ? value[0] ?? "" : value ?? "";
}

function normalizeSource(value: string): ReportSource {
  const sources: Record<string, ReportSource> = {
    chat: "CHAT",
    trip: "TRIP",
    "completed-trip": "TRIP",
    review: "REVIEW",
    profile: "PROFILE",
    payment: "PAYMENT",
  };

  return sources[value.toLowerCase()] ?? "OTHER";
}
