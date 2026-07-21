export type CreditTransactionType =
  | "CREDIT_GRANTED_DRIVER_CANCELLED"
  | "CREDIT_USED_RESERVATION"
  | "CREDIT_ADJUSTMENT"
  | "CREDIT_EXPIRED";

export type CreditTransaction = {
  id: string;
  userId: string;
  amount: number;
  type: CreditTransactionType;
  description: string;
  bookingId?: string;
  tripId?: string;
  createdAt: string;
};
