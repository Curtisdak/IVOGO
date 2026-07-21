import type {
  CancellationResponse,
  Dispute,
} from "@/features/disputes/types";

const pendingResponses: CancellationResponse[] = [
  {
    id: "response-pending-awa",
    disputeId: "dispute-driver-cancellation-pending",
    tripId: "abj-yak-001",
    userId: "user-awa",
    userName: "Awa Koné",
    role: "TRAVELER",
    answer: "TRIP_DID_NOT_HAPPEN",
    comment: "Le conducteur n'est pas venu au point de départ.",
    createdAt: "2026-07-20T08:20:00.000Z",
  },
];

const mixedResponses: CancellationResponse[] = [
  {
    id: "response-review-jean",
    disputeId: "dispute-suspicious-review",
    tripId: "abj-dal-005",
    userId: "user-jean",
    userName: "Jean Kouassi",
    role: "TRAVELER",
    answer: "TRIP_HAPPENED",
    createdAt: "2026-07-16T10:00:00.000Z",
  },
  {
    id: "response-review-mariam",
    disputeId: "dispute-suspicious-review",
    tripId: "abj-dal-005",
    userId: "user-mariam",
    userName: "Mariam Traoré",
    role: "TRAVELER",
    answer: "TRIP_DID_NOT_HAPPEN",
    createdAt: "2026-07-16T10:12:00.000Z",
  },
];

const approvedResponses: CancellationResponse[] = [
  {
    id: "response-approved-awa",
    disputeId: "dispute-credit-approved",
    tripId: "abj-yak-002",
    userId: "user-awa",
    userName: "Awa Koné",
    role: "TRAVELER",
    answer: "TRIP_DID_NOT_HAPPEN",
    createdAt: "2026-07-14T08:00:00.000Z",
  },
  {
    id: "response-approved-jean",
    disputeId: "dispute-credit-approved",
    tripId: "abj-yak-002",
    userId: "user-jean",
    userName: "Jean Kouassi",
    role: "TRAVELER",
    answer: "TRIP_DID_NOT_HAPPEN",
    createdAt: "2026-07-14T08:04:00.000Z",
  },
];

const rejectedResponses: CancellationResponse[] = [
  {
    id: "response-rejected-jean",
    disputeId: "dispute-credit-rejected",
    tripId: "abj-yak-003",
    userId: "user-jean",
    userName: "Jean Kouassi",
    role: "TRAVELER",
    answer: "TRIP_HAPPENED",
    createdAt: "2026-07-11T12:30:00.000Z",
  },
];

export const initialMockDisputes: Dispute[] = [
  {
    id: "dispute-driver-cancellation-pending",
    tripId: "abj-yak-001",
    bookingId: "BOOKING_IVO_001",
    openedByUserId: "driver-kouassi",
    openedByName: "Kouassi O.",
    type: "DRIVER_CANCELLATION",
    status: "PENDING_CONFIRMATION",
    responses: pendingResponses,
    createdAt: "2026-07-20T08:05:00.000Z",
    updatedAt: "2026-07-20T08:20:00.000Z",
  },
  {
    id: "dispute-suspicious-review",
    tripId: "abj-dal-005",
    openedByUserId: "user-jean",
    openedByName: "Jean Kouassi",
    type: "DRIVER_CANCELLATION",
    status: "UNDER_REVIEW",
    responses: mixedResponses,
    createdAt: "2026-07-16T09:30:00.000Z",
    updatedAt: "2026-07-16T10:12:00.000Z",
  },
  {
    id: "dispute-credit-approved",
    tripId: "abj-yak-002",
    openedByUserId: "driver-ami",
    openedByName: "Ami A.",
    type: "DRIVER_CANCELLATION",
    status: "CREDIT_APPROVED",
    responses: approvedResponses,
    createdAt: "2026-07-14T07:45:00.000Z",
    updatedAt: "2026-07-15T09:00:00.000Z",
  },
  {
    id: "dispute-credit-rejected",
    tripId: "abj-yak-003",
    openedByUserId: "driver-traore",
    openedByName: "Traoré B.",
    type: "DRIVER_CANCELLATION",
    status: "CREDIT_REJECTED",
    responses: rejectedResponses,
    createdAt: "2026-07-11T12:00:00.000Z",
    updatedAt: "2026-07-12T08:10:00.000Z",
  },
];

export const initialMockCancellationResponses = initialMockDisputes.flatMap(
  (dispute) => dispute.responses
);
