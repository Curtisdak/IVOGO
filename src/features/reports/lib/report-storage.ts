import { initialMockReports } from "@/features/reports/mock-reports";
import type { Report, ReportStatus } from "@/features/reports/types";

const REPORTS_STORAGE_KEY = "ivogo.reports";
const REPORTS_SEEDED_STORAGE_KEY = "ivogo.reportsSeeded";

export function readReports(): Report[] {
  if (typeof window === "undefined") {
    return initialMockReports;
  }

  seedMockReportsOnce();

  try {
    const rawReports = window.localStorage.getItem(REPORTS_STORAGE_KEY);
    return rawReports ? (JSON.parse(rawReports) as Report[]) : [];
  } catch {
    return initialMockReports;
  }
}

export function readReportById(reportId: string) {
  return readReports().find((report) => report.id === reportId) ?? null;
}

export function addReport(report: Report) {
  if (typeof window === "undefined") {
    return;
  }

  // In production, reports will be stored in Neon PostgreSQL via Prisma and reviewed by admins.
  writeReports([report, ...readReports()]);
}

export function updateReportStatus(reportId: string, status: ReportStatus) {
  if (typeof window === "undefined") {
    return;
  }

  writeReports(
    readReports().map((report) =>
      report.id === reportId
        ? { ...report, status, updatedAt: new Date().toISOString() }
        : report
    )
  );
}

function seedMockReportsOnce() {
  if (typeof window === "undefined") {
    return;
  }

  if (window.localStorage.getItem(REPORTS_SEEDED_STORAGE_KEY)) {
    return;
  }

  writeReports(initialMockReports);
  window.localStorage.setItem(REPORTS_SEEDED_STORAGE_KEY, "true");
}

function writeReports(reports: Report[]) {
  if (typeof window === "undefined") {
    return;
  }

  window.localStorage.setItem(REPORTS_STORAGE_KEY, JSON.stringify(reports));
}
