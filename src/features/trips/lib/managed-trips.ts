import { getStoredTripStatus } from "@/features/bookings/lib/boarding-storage";
import { findTripById, type MockTrip } from "@/features/trips/mock-trips";
import {
  readDriverTripById,
  type DriverPublishedTrip,
} from "@/features/trips/lib/trip-storage";
import type { TripStatus } from "@/features/trips/types";

export type ManagedTrip = {
  id: string;
  fromCity: string;
  toCity: string;
  departureArea: string;
  arrivalArea: string;
  departureDate: string;
  departureTime: string;
  pricePerSeat: number;
  availableSeats: number;
  status: TripStatus;
  source: "mock" | "local";
};

export function mockTripToManagedTrip(trip: MockTrip): ManagedTrip {
  return {
    id: trip.id,
    fromCity: trip.fromCity,
    toCity: trip.toCity,
    departureArea: trip.departureArea,
    arrivalArea: trip.arrivalArea,
    departureDate: trip.departureDate,
    departureTime: trip.departureTime,
    pricePerSeat: trip.pricePerSeat,
    availableSeats: trip.availableSeats,
    status: getStoredTripStatus(trip.id, "PUBLISHED"),
    source: "mock",
  };
}

export function localTripToManagedTrip(trip: DriverPublishedTrip): ManagedTrip {
  return {
    id: trip.id,
    fromCity: trip.fromCity,
    toCity: trip.toCity,
    departureArea: trip.departureArea,
    arrivalArea: trip.arrivalArea,
    departureDate: trip.departureDate,
    departureTime: trip.departureTime,
    pricePerSeat: trip.pricePerSeat,
    availableSeats: trip.availableSeats,
    status: getStoredTripStatus(trip.id, trip.status),
    source: "local",
  };
}

export function readManagedTrip(tripId: string): ManagedTrip | null {
  const localTrip = readDriverTripById(tripId);

  if (localTrip) {
    return localTripToManagedTrip(localTrip);
  }

  const mockTrip = findTripById(tripId);

  return mockTrip ? mockTripToManagedTrip(mockTrip) : null;
}
