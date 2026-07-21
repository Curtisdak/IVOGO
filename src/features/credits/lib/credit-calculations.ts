import type { CreditTransaction } from "@/features/credits/types";

export function getCreditBalance(transactions: CreditTransaction[]): number {
  return Math.max(
    0,
    transactions.reduce((total, transaction) => total + transaction.amount, 0)
  );
}

export function useCreditForReservation(params: {
  availableCredit: number;
  reservationFeeTotal: number;
}): {
  creditUsed: number;
  amountToPayNow: number;
} {
  const availableCredit = Math.max(0, params.availableCredit);
  const reservationFeeTotal = Math.max(0, params.reservationFeeTotal);
  const creditUsed = Math.min(availableCredit, reservationFeeTotal);

  return {
    creditUsed,
    amountToPayNow: Math.max(0, reservationFeeTotal - creditUsed),
  };
}

export function parseCreditUsedParam(value: string | string[] | undefined) {
  const rawValue = Array.isArray(value) ? value[0] : value;
  const parsedValue = Number.parseInt(rawValue ?? "0", 10);

  if (!Number.isFinite(parsedValue)) {
    return 0;
  }

  return Math.max(0, parsedValue);
}
