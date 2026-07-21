import {
  getStoredBookingStatus,
  markPassengerBoarded,
} from "@/features/bookings/lib/boarding-storage";
import {
  getMockPassengersForTrip,
  type MockPassengerReservation,
} from "@/features/bookings/mock-passengers";

export type MockQrValidationResult =
  | {
      status: "valid";
      passenger: MockPassengerReservation;
    }
  | {
      status: "already-boarded";
      passenger: MockPassengerReservation;
    }
  | {
      status: "invalid";
    };

export function validateMockQrToken(params: {
  tripId: string;
  token: string;
}): MockQrValidationResult {
  const passenger = getMockPassengersForTrip(params.tripId).find(
    (item) => item.qrToken === params.token.trim()
  );

  if (!passenger) {
    return { status: "invalid" };
  }

  const bookingStatus = getStoredBookingStatus(
    passenger.bookingId,
    passenger.bookingStatus
  );

  if (bookingStatus === "BOARDED" || bookingStatus === "COMPLETED") {
    return {
      status: "already-boarded",
      passenger: {
        ...passenger,
        bookingStatus,
      },
    };
  }

  if (bookingStatus !== "CONFIRMED") {
    return { status: "invalid" };
  }

  markPassengerBoarded({
    tripId: params.tripId,
    bookingId: passenger.bookingId,
  });

  return {
    status: "valid",
    passenger: {
      ...passenger,
      bookingStatus: "BOARDED",
    },
  };
}
