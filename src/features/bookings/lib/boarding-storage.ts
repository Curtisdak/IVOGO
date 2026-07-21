import type { BookingStatus } from "@/features/bookings/types";
import type { TripStatus } from "@/features/trips/types";

type BoardingStorage = {
  bookingStatuses: Record<string, BookingStatus>;
  tripStatuses: Record<string, TripStatus>;
  startedAt: Record<string, string>;
  completedAt: Record<string, string>;
};

const BOARDING_STORAGE_KEY = "ivogo.boardingState";

const emptyBoardingStorage: BoardingStorage = {
  bookingStatuses: {},
  tripStatuses: {},
  startedAt: {},
  completedAt: {},
};

export function readBoardingStorage(): BoardingStorage {
  if (typeof window === "undefined") {
    return emptyBoardingStorage;
  }

  try {
    const rawState = window.localStorage.getItem(BOARDING_STORAGE_KEY);

    if (!rawState) {
      return emptyBoardingStorage;
    }

    return {
      ...emptyBoardingStorage,
      ...(JSON.parse(rawState) as BoardingStorage),
    };
  } catch {
    return emptyBoardingStorage;
  }
}

function saveBoardingStorage(state: BoardingStorage) {
  if (typeof window === "undefined") {
    return;
  }

  // In production, boarding state will be stored in the backend through Prisma.
  // localStorage is only for the frontend prototype.
  window.localStorage.setItem(BOARDING_STORAGE_KEY, JSON.stringify(state));
}

export function getStoredBookingStatus(
  bookingId: string,
  fallback: BookingStatus
): BookingStatus {
  return readBoardingStorage().bookingStatuses[bookingId] ?? fallback;
}

export function getStoredTripStatus(
  tripId: string,
  fallback: TripStatus = "PUBLISHED"
): TripStatus {
  return readBoardingStorage().tripStatuses[tripId] ?? fallback;
}

export function markPassengerBoarded(params: {
  tripId: string;
  bookingId: string;
}) {
  const state = readBoardingStorage();

  saveBoardingStorage({
    ...state,
    bookingStatuses: {
      ...state.bookingStatuses,
      [params.bookingId]: "BOARDED",
    },
    tripStatuses: {
      ...state.tripStatuses,
      [params.tripId]: state.tripStatuses[params.tripId] ?? "BOARDING",
    },
  });
}

export function updateBoardingTripStatus(tripId: string, status: TripStatus) {
  const state = readBoardingStorage();
  const now = new Date().toISOString();

  saveBoardingStorage({
    ...state,
    tripStatuses: {
      ...state.tripStatuses,
      [tripId]: status,
    },
    startedAt:
      status === "STARTED"
        ? { ...state.startedAt, [tripId]: now }
        : state.startedAt,
    completedAt:
      status === "COMPLETED"
        ? { ...state.completedAt, [tripId]: now }
        : state.completedAt,
  });
}

export function markTripBookingsCompleted(tripId: string, bookingIds: string[]) {
  const state = readBoardingStorage();
  const bookingStatuses = { ...state.bookingStatuses };

  for (const bookingId of bookingIds) {
    if (bookingStatuses[bookingId] === "BOARDED") {
      bookingStatuses[bookingId] = "COMPLETED";
    }
  }

  saveBoardingStorage({
    ...state,
    bookingStatuses,
  });
}

export function getTripCompletedAt(tripId: string) {
  return readBoardingStorage().completedAt[tripId];
}
