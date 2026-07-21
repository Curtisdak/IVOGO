import {
  initialMockCancellationResponses,
  initialMockDisputes,
} from "@/features/disputes/mock-disputes";
import type {
  CancellationResponse,
  Dispute,
  DisputeStatus,
} from "@/features/disputes/types";

const DISPUTES_STORAGE_KEY = "ivogo.disputes";
const DISPUTES_SEEDED_STORAGE_KEY = "ivogo.disputesSeeded";
const RESPONSES_STORAGE_KEY = "ivogo.cancellationResponses";

export function readDisputes(): Dispute[] {
  if (typeof window === "undefined") {
    return initialMockDisputes;
  }

  seedMockDisputesOnce();

  try {
    const rawDisputes = window.localStorage.getItem(DISPUTES_STORAGE_KEY);
    const disputes = rawDisputes ? (JSON.parse(rawDisputes) as Dispute[]) : [];
    const responses = readCancellationResponses();

    return disputes.map((dispute) => ({
      ...dispute,
      responses: responses.filter((response) => response.disputeId === dispute.id),
    }));
  } catch {
    return initialMockDisputes;
  }
}

export function readDisputeByTripId(tripId: string) {
  return readDisputes().find((dispute) => dispute.tripId === tripId) ?? null;
}

export function readDisputeById(disputeId: string) {
  return readDisputes().find((dispute) => dispute.id === disputeId) ?? null;
}

export function addDispute(dispute: Dispute) {
  if (typeof window === "undefined") {
    return;
  }

  // In production, reports and disputes must be stored in Neon PostgreSQL via Prisma and reviewed in the admin dashboard.
  writeDisputes([dispute, ...readDisputes()]);
}

export function updateDisputeStatus(
  disputeId: string,
  status: DisputeStatus
) {
  if (typeof window === "undefined") {
    return;
  }

  writeDisputes(
    readDisputes().map((dispute) =>
      dispute.id === disputeId
        ? { ...dispute, status, updatedAt: new Date().toISOString() }
        : dispute
    )
  );
}

export function readCancellationResponses(): CancellationResponse[] {
  if (typeof window === "undefined") {
    return initialMockCancellationResponses;
  }

  try {
    const rawResponses = window.localStorage.getItem(RESPONSES_STORAGE_KEY);
    return rawResponses
      ? (JSON.parse(rawResponses) as CancellationResponse[])
      : initialMockCancellationResponses;
  } catch {
    return initialMockCancellationResponses;
  }
}

export function addCancellationResponse(response: CancellationResponse) {
  if (typeof window === "undefined") {
    return;
  }

  const responses = readCancellationResponses().filter(
    (item) =>
      !(item.disputeId === response.disputeId && item.userId === response.userId)
  );
  window.localStorage.setItem(
    RESPONSES_STORAGE_KEY,
    JSON.stringify([response, ...responses])
  );

  const disputes = readDisputes().map((dispute) =>
    dispute.id === response.disputeId
      ? { ...dispute, updatedAt: response.createdAt }
      : dispute
  );
  writeDisputes(disputes);
}

function seedMockDisputesOnce() {
  if (typeof window === "undefined") {
    return;
  }

  if (window.localStorage.getItem(DISPUTES_SEEDED_STORAGE_KEY)) {
    return;
  }

  writeDisputes(initialMockDisputes);
  window.localStorage.setItem(
    RESPONSES_STORAGE_KEY,
    JSON.stringify(initialMockCancellationResponses)
  );
  window.localStorage.setItem(DISPUTES_SEEDED_STORAGE_KEY, "true");
}

function writeDisputes(disputes: Dispute[]) {
  if (typeof window === "undefined") {
    return;
  }

  window.localStorage.setItem(DISPUTES_STORAGE_KEY, JSON.stringify(disputes));
}
