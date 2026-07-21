export type BookingStatus =
  | "PENDING_PAYMENT"
  | "CONFIRMED"
  | "BOARDED"
  | "COMPLETED"
  | "CANCELLED_BY_TRAVELER"
  | "CANCELLED_BY_DRIVER"
  | "UNDER_REVIEW";

export type MockBooking = {
  id: string;
  tripId: string;
  seats: number;
  reservationFeeTotal: number;
  tripAmountToPayDriver: number;
  status: BookingStatus;
  qrToken: string;
  createdAt: string;
};
