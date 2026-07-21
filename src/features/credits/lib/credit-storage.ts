import {
  initialMockCreditTransactions,
  MOCK_CREDIT_USER_ID,
} from "@/features/credits/mock-credit";
import type { CreditTransaction } from "@/features/credits/types";

const CREDIT_TRANSACTIONS_STORAGE_KEY = "ivogo.creditTransactions";
const CREDIT_SEEDED_STORAGE_KEY = "ivogo.creditSeeded";

export function readCreditTransactions(): CreditTransaction[] {
  if (typeof window === "undefined") {
    return [];
  }

  seedMockCreditTransactionsOnce();

  try {
    const rawTransactions = window.localStorage.getItem(
      CREDIT_TRANSACTIONS_STORAGE_KEY
    );

    return rawTransactions
      ? (JSON.parse(rawTransactions) as CreditTransaction[])
      : [];
  } catch {
    return [];
  }
}

export function addMockCreditTransaction(transaction: CreditTransaction): void {
  if (typeof window === "undefined") {
    return;
  }

  // In production, IvoGo Credit must be stored in Neon PostgreSQL through Prisma as a transaction ledger. The server must calculate and validate the balance. The frontend must never be trusted for credit balance or credit usage.
  const transactions = readCreditTransactions();

  writeCreditTransactions([transaction, ...transactions]);
}

export function addCreditUsedReservationTransaction(params: {
  amount: number;
  bookingId: string;
  tripId: string;
  routeLabel: string;
}): void {
  if (params.amount <= 0) {
    return;
  }

  addMockCreditTransaction({
    id: `credit-used-${params.bookingId}`,
    userId: MOCK_CREDIT_USER_ID,
    amount: -Math.abs(params.amount),
    type: "CREDIT_USED_RESERVATION",
    description: `Crédit utilisé pour une réservation — ${params.routeLabel}`,
    bookingId: params.bookingId,
    tripId: params.tripId,
    createdAt: new Date().toISOString(),
  });
}

export function resetMockCreditTransactions(): void {
  if (typeof window === "undefined") {
    return;
  }

  window.localStorage.setItem(CREDIT_SEEDED_STORAGE_KEY, "true");
  writeCreditTransactions([]);
}

function seedMockCreditTransactionsOnce() {
  if (typeof window === "undefined") {
    return;
  }

  const seeded = window.localStorage.getItem(CREDIT_SEEDED_STORAGE_KEY);

  if (seeded) {
    return;
  }

  writeCreditTransactions(initialMockCreditTransactions);
  window.localStorage.setItem(CREDIT_SEEDED_STORAGE_KEY, "true");
}

function writeCreditTransactions(transactions: CreditTransaction[]) {
  if (typeof window === "undefined") {
    return;
  }

  window.localStorage.setItem(
    CREDIT_TRANSACTIONS_STORAGE_KEY,
    JSON.stringify(transactions)
  );
}
