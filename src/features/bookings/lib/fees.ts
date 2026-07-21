export const RESERVATION_FEE_PERCENTAGE = 0.1;
export const MIN_RESERVATION_FEE_FCFA = 300;
export const MAX_RESERVATION_FEE_FCFA = 1000;

export function calculateReservationFeePerSeat(pricePerSeat: number): number {
  const percentageFee = Math.round(pricePerSeat * RESERVATION_FEE_PERCENTAGE);

  return Math.min(
    Math.max(percentageFee, MIN_RESERVATION_FEE_FCFA),
    MAX_RESERVATION_FEE_FCFA
  );
}

export function calculateReservationFeeTotal(params: {
  pricePerSeat: number;
  seats: number;
}): number {
  return calculateReservationFeePerSeat(params.pricePerSeat) * params.seats;
}

export function calculateTripAmountPaidToDriver(params: {
  pricePerSeat: number;
  seats: number;
}): number {
  return params.pricePerSeat * params.seats;
}

export function formatFCFA(amount: number): string {
  return new Intl.NumberFormat("fr-CI").format(amount) + " FCFA";
}
