import type { TripStatus } from "@/features/trips/types";

export type DriverPublishedTrip = {
  id: string;
  fromCity: string;
  departureArea: string;
  departureDescription: string;
  toCity: string;
  arrivalArea: string;
  arrivalDescription: string;
  departureDate: string;
  departureTime: string;
  estimatedDuration?: string;
  pricePerSeat: number;
  availableSeats: number;
  allowLuggage: boolean;
  allowSmoking: boolean;
  allowMusic: boolean;
  notes?: string;
  status: TripStatus;
  reservationsCount: number;
  createdAt: string;
};

export type DriverPublishedTripInput = Omit<
  DriverPublishedTrip,
  "id" | "status" | "reservationsCount" | "createdAt"
>;

const DRIVER_TRIPS_STORAGE_KEY = "ivogo.driverTrips";

export function createDriverPublishedTrip(
  input: DriverPublishedTripInput
): DriverPublishedTrip {
  return {
    id: `driver-trip-${Date.now().toString(36)}`,
    ...input,
    status: "PUBLISHED",
    reservationsCount: 0,
    createdAt: new Date().toISOString(),
  };
}

export function readDriverTrips(): DriverPublishedTrip[] {
  if (typeof window === "undefined") {
    return [];
  }

  try {
    const rawTrips = window.localStorage.getItem(DRIVER_TRIPS_STORAGE_KEY);

    return rawTrips ? (JSON.parse(rawTrips) as DriverPublishedTrip[]) : [];
  } catch {
    return [];
  }
}

export function saveDriverTrip(trip: DriverPublishedTrip) {
  if (typeof window === "undefined") {
    return;
  }

  // In production, published trips will be stored in Neon PostgreSQL through Prisma.
  // localStorage is only for the frontend prototype.
  const existingTrips = readDriverTrips();

  window.localStorage.setItem(
    DRIVER_TRIPS_STORAGE_KEY,
    JSON.stringify([trip, ...existingTrips])
  );
}

export function readDriverTripById(tripId: string): DriverPublishedTrip | null {
  return readDriverTrips().find((trip) => trip.id === tripId) ?? null;
}

export function updateStoredDriverTripStatus(
  tripId: string,
  status: TripStatus
) {
  if (typeof window === "undefined") {
    return;
  }

  const trips = readDriverTrips();
  const nextTrips = trips.map((trip) =>
    trip.id === tripId ? { ...trip, status } : trip
  );

  window.localStorage.setItem(
    DRIVER_TRIPS_STORAGE_KEY,
    JSON.stringify(nextTrips)
  );
}
