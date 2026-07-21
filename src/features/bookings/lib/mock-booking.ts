import type { MockBooking } from "@/features/bookings/types";

const MOCK_BOOKINGS_STORAGE_KEY = "ivogo.mockBookings";

export function createMockBooking(params: {
  tripId: string;
  seats: number;
  reservationFeeTotal: number;
  tripAmountToPayDriver: number;
}): MockBooking {
  const id = `IVG-${Date.now().toString(36).toUpperCase()}-${Math.random()
    .toString(36)
    .slice(2, 6)
    .toUpperCase()}`;

  return {
    id,
    tripId: params.tripId,
    seats: params.seats,
    reservationFeeTotal: params.reservationFeeTotal,
    tripAmountToPayDriver: params.tripAmountToPayDriver,
    status: "CONFIRMED",
    qrToken: `ivogo:booking:${id}`,
    createdAt: new Date().toISOString(),
  };
}

export function saveMockBooking(booking: MockBooking) {
  if (typeof window === "undefined") {
    return;
  }

  // In production, bookings will be stored in Neon PostgreSQL through Prisma.
  // localStorage is only for the frontend prototype.
  const existingBookings = readMockBookings();
  const nextBookings = [
    booking,
    ...existingBookings.filter((item) => item.id !== booking.id),
  ];

  window.localStorage.setItem(
    MOCK_BOOKINGS_STORAGE_KEY,
    JSON.stringify(nextBookings)
  );
}

export function readMockBookings(): MockBooking[] {
  if (typeof window === "undefined") {
    return [];
  }

  try {
    const rawBookings = window.localStorage.getItem(MOCK_BOOKINGS_STORAGE_KEY);

    if (!rawBookings) {
      return [];
    }

    return JSON.parse(rawBookings) as MockBooking[];
  } catch {
    return [];
  }
}
