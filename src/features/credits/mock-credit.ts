import type { CreditTransaction } from "@/features/credits/types";

export const MOCK_CREDIT_USER_ID = "demo-traveler";

export const initialMockCreditTransactions: CreditTransaction[] = [
  {
    id: "credit-seed-driver-cancelled-abj-bke",
    userId: MOCK_CREDIT_USER_ID,
    amount: 500,
    type: "CREDIT_GRANTED_DRIVER_CANCELLED",
    description:
      "Crédit accordé après annulation conducteur confirmée — Abidjan → Bouaké",
    tripId: "abj-bke-001",
    createdAt: "2026-07-08T10:00:00.000Z",
  },
  {
    id: "credit-seed-used-abj-yak",
    userId: MOCK_CREDIT_USER_ID,
    amount: -300,
    type: "CREDIT_USED_RESERVATION",
    description: "Crédit utilisé pour une réservation — Abidjan → Yamoussoukro",
    tripId: "abj-yak-002",
    bookingId: "IVG-DEMO-YAK",
    createdAt: "2026-07-09T15:30:00.000Z",
  },
];

export function createDemoCreditGrant(amount = 500): CreditTransaction {
  return {
    id: `credit-demo-${Date.now().toString(36)}`,
    userId: MOCK_CREDIT_USER_ID,
    amount,
    type: "CREDIT_ADJUSTMENT",
    description: "Crédit test ajouté pour la démonstration du prototype",
    createdAt: new Date().toISOString(),
  };
}
