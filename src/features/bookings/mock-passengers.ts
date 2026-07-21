import type { BookingStatus } from "@/features/bookings/types";
import { getStoredBookingStatus } from "@/features/bookings/lib/boarding-storage";
import {
  calculateReservationFeeTotal,
  calculateTripAmountPaidToDriver,
} from "@/features/bookings/lib/fees";
import { findTripById } from "@/features/trips/mock-trips";

export type MockPassengerReservation = {
  id: string;
  firstName: string;
  profileImageUrl?: string;
  seats: number;
  rating: number;
  completedTrips: number;
  bookingId: string;
  bookingStatus: BookingStatus;
  reservationFeePaid: number;
  tripAmountToPayDriver: number;
  qrToken: string;
  createdAt: string;
};

const passengerPool = [
  { firstName: "Awa Koné", rating: 4.9, completedTrips: 18 },
  { firstName: "Jean Kouassi", rating: 4.7, completedTrips: 31 },
  { firstName: "Mariam Traoré", rating: 4.8, completedTrips: 24 },
  { firstName: "Serge N’Guessan", rating: 4.6, completedTrips: 14 },
];

const tripPassengerConfig: Record<
  string,
  Array<{ passengerIndex: number; seats: number; bookingNumber: string }>
> = {
  "abj-bke-001": [
    { passengerIndex: 0, seats: 2, bookingNumber: "BOOKING_001" },
    { passengerIndex: 1, seats: 1, bookingNumber: "BOOKING_002" },
  ],
  "abj-yak-002": [
    { passengerIndex: 2, seats: 1, bookingNumber: "BOOKING_003" },
    { passengerIndex: 3, seats: 1, bookingNumber: "BOOKING_004" },
  ],
  "abj-spy-003": [
    { passengerIndex: 0, seats: 1, bookingNumber: "BOOKING_005" },
    { passengerIndex: 2, seats: 2, bookingNumber: "BOOKING_006" },
  ],
  "bke-abj-004": [
    { passengerIndex: 1, seats: 1, bookingNumber: "BOOKING_007" },
  ],
  "abj-dal-005": [
    { passengerIndex: 3, seats: 1, bookingNumber: "BOOKING_008" },
    { passengerIndex: 0, seats: 1, bookingNumber: "BOOKING_009" },
  ],
  "yak-kgo-006": [
    { passengerIndex: 2, seats: 2, bookingNumber: "BOOKING_010" },
    { passengerIndex: 1, seats: 1, bookingNumber: "BOOKING_011" },
  ],
};

export function getMockPassengersForTrip(
  tripId: string
): MockPassengerReservation[] {
  const trip = findTripById(tripId);
  const config = tripPassengerConfig[tripId];

  if (!trip || !config) {
    return [];
  }

  return config.map(({ passengerIndex, seats, bookingNumber }, index) => {
    const passenger = passengerPool[passengerIndex];

    return {
      id: `${tripId}-passenger-${index + 1}`,
      firstName: passenger.firstName,
      seats,
      rating: passenger.rating,
      completedTrips: passenger.completedTrips,
      bookingId: bookingNumber,
      bookingStatus: "CONFIRMED",
      reservationFeePaid: calculateReservationFeeTotal({
        pricePerSeat: trip.pricePerSeat,
        seats,
      }),
      tripAmountToPayDriver: calculateTripAmountPaidToDriver({
        pricePerSeat: trip.pricePerSeat,
        seats,
      }),
      qrToken: `ivogo:booking:${bookingNumber}`,
      createdAt: trip.createdAt,
    };
  });
}

export function findMockPassengerByBookingId(
  tripId: string,
  bookingId: string
) {
  return getMockPassengersForTrip(tripId).find(
    (passenger) => passenger.bookingId === bookingId
  );
}

export function getPassengersWithStoredStatuses(tripId: string) {
  return getMockPassengersForTrip(tripId).map((passenger) => ({
    ...passenger,
    bookingStatus: getStoredBookingStatus(
      passenger.bookingId,
      passenger.bookingStatus
    ),
  }));
}
