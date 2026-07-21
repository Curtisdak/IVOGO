import {
  readAdminDrivers,
  readAdminUsers,
  readReviewModerationStates,
  readTripModerationStates,
} from "@/features/admin/lib/admin-storage";
import type { AdminMetrics, AdminTripRecord } from "@/features/admin/types";
import { getPassengersWithStoredStatuses } from "@/features/bookings/mock-passengers";
import { readDisputes } from "@/features/disputes/lib/dispute-storage";
import { readReports } from "@/features/reports/lib/report-storage";
import { readReviews } from "@/features/reviews/lib/review-storage";
import { mockTripToManagedTrip } from "@/features/trips/lib/managed-trips";
import { readDriverTrips } from "@/features/trips/lib/trip-storage";
import { mockTrips } from "@/features/trips/mock-trips";

export function calculateAdminMetrics(): AdminMetrics {
  const drivers = readAdminDrivers();
  const users = readAdminUsers();
  const reports = readReports();
  const disputes = readDisputes();
  const reviews = readReviews();
  const reviewStates = readReviewModerationStates();
  const trips = readAdminTripRecords();
  const passengers = mockTrips.flatMap((trip) =>
    getPassengersWithStoredStatuses(trip.id)
  );
  const reservationFeesGenerated = passengers.reduce(
    (total, passenger) => total + passenger.reservationFeePaid,
    0
  );

  return {
    reservationsToday: Math.max(12, passengers.filter((item) => item.createdAt.startsWith("2026-07-21")).length),
    publishedTrips: trips.filter((trip) => trip.status === "PUBLISHED").length,
    pendingDrivers: drivers.filter((driver) => driver.status === "PENDING_REVIEW").length,
    openReports: reports.filter((report) => report.status === "OPEN" || report.status === "UNDER_REVIEW").length,
    activeDisputes: disputes.filter((dispute) => dispute.status === "PENDING_CONFIRMATION" || dispute.status === "UNDER_REVIEW").length,
    creditDecisionsPending: disputes.filter((dispute) => dispute.status === "UNDER_REVIEW").length,
    reviewsToModerate: reviews.filter((review) => reviewStates[review.id] === "FLAGGED").length,
    activeUsers: users.filter((user) => user.status === "ACTIVE").length,
    totalUsers: Math.max(2840, users.length),
    totalDrivers: Math.max(312, drivers.length),
    verifiedDrivers: Math.max(246, drivers.filter((driver) => driver.status === "VERIFIED").length),
    completedTrips: Math.max(1248, trips.filter((trip) => trip.status === "COMPLETED").length),
    totalReservations: Math.max(4980, passengers.length),
    reservationFeesGenerated: Math.max(1494000, reservationFeesGenerated),
    averageReservationFee: passengers.length > 0 ? Math.round(reservationFeesGenerated / passengers.length) : 300,
    reportsOpened: reports.filter((report) => report.status !== "RESOLVED" && report.status !== "REJECTED").length,
    disputesOpened: disputes.filter((dispute) => dispute.status !== "RESOLVED").length,
    creditGranted: disputes.filter((dispute) => dispute.status === "CREDIT_APPROVED").length * 300,
    qrScans: passengers.filter((passenger) => passenger.bookingStatus === "BOARDED" || passenger.bookingStatus === "COMPLETED").length,
  };
}

export function readAdminTripRecords(): AdminTripRecord[] {
  const moderationStates = readTripModerationStates();
  const mockRecords = mockTrips.map((trip) => {
    const managedTrip = mockTripToManagedTrip(trip);
    const passengers = getPassengersWithStoredStatuses(trip.id);
    return {
      id: trip.id,
      route: `${trip.fromCity} → ${trip.toCity}`,
      driverName: `${trip.driver.firstName} ${trip.driver.lastInitial ?? ""}`.trim(),
      departureDate: trip.departureDate,
      departureTime: trip.departureTime,
      pricePerSeat: trip.pricePerSeat,
      totalSeats: trip.totalSeats,
      availableSeats: trip.availableSeats,
      reservationsCount: passengers.length,
      status: managedTrip.status,
      moderationStatus: moderationStates[trip.id] ?? "NORMAL",
    } satisfies AdminTripRecord;
  });

  const localRecords = readDriverTrips().map(
    (trip) =>
      ({
        id: trip.id,
        route: `${trip.fromCity} → ${trip.toCity}`,
        driverName: "Conducteur local",
        departureDate: trip.departureDate,
        departureTime: trip.departureTime,
        pricePerSeat: trip.pricePerSeat,
        totalSeats: trip.availableSeats + trip.reservationsCount,
        availableSeats: trip.availableSeats,
        reservationsCount: trip.reservationsCount,
        status: trip.status,
        moderationStatus: moderationStates[trip.id] ?? "NORMAL",
      }) satisfies AdminTripRecord
  );

  return [...mockRecords, ...localRecords];
}
