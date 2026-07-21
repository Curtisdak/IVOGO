import type { DriverStatus } from "@/features/drivers/types";
import type { TripStatus } from "@/features/trips/types";
import type { UserRole } from "@/features/users/types";

export type AdminTargetType =
  | "DRIVER"
  | "REPORT"
  | "DISPUTE"
  | "USER"
  | "TRIP"
  | "REVIEW"
  | "NOTIFICATION";

export type AdminAction = {
  id: string;
  adminName: string;
  actionType: string;
  targetType: AdminTargetType;
  targetId: string;
  note?: string;
  createdAt: string;
};

export type AdminDriverRecord = {
  id: string;
  firstName: string;
  lastName: string;
  phone: string;
  email?: string;
  status: DriverStatus;
  submittedAt?: string;
  rejectionReason?: string;
  license: {
    name: string;
    number: string;
    hasPhoto: boolean;
  };
  vehicle: {
    brand: string;
    model: string;
    color: string;
    plateNumber: string;
    seats: number;
    photoNames: string[];
  };
  checks: {
    phoneVerified: boolean;
    profilePhoto: boolean;
    licenseUploaded: boolean;
    plateProvided: boolean;
    vehiclePhotos: boolean;
  };
};

export type AdminUserStatus = "ACTIVE" | "WATCHLIST" | "SUSPENDED";

export type AdminUserRecord = {
  id: string;
  name: string;
  phone: string;
  phoneVerified: boolean;
  email?: string;
  roles: UserRole[];
  rating: number;
  completedTrips: number;
  reportCount: number;
  status: AdminUserStatus;
  trustNotes: string[];
  internalNote?: string;
};

export type ReviewModerationStatus = "VISIBLE" | "FLAGGED" | "HIDDEN";

export type TripModerationStatus = "NORMAL" | "FLAGGED" | "UNDER_REVIEW";

export type AdminMetrics = {
  reservationsToday: number;
  publishedTrips: number;
  pendingDrivers: number;
  openReports: number;
  activeDisputes: number;
  creditDecisionsPending: number;
  reviewsToModerate: number;
  activeUsers: number;
  totalUsers: number;
  totalDrivers: number;
  verifiedDrivers: number;
  completedTrips: number;
  totalReservations: number;
  reservationFeesGenerated: number;
  averageReservationFee: number;
  reportsOpened: number;
  disputesOpened: number;
  creditGranted: number;
  qrScans: number;
};

export type AdminTripRecord = {
  id: string;
  route: string;
  driverName: string;
  departureDate: string;
  departureTime: string;
  pricePerSeat: number;
  totalSeats: number;
  availableSeats: number;
  reservationsCount: number;
  status: TripStatus;
  moderationStatus: TripModerationStatus;
};

export type AdminNotificationAudience =
  | "ALL"
  | "TRAVELERS"
  | "DRIVERS"
  | "USER";

export type AdminNotificationPriority = "NORMAL" | "IMPORTANT" | "URGENT";

export type AdminNotificationChannel = "IN_APP" | "PUSH" | "SMS";

export type AdminNotification = {
  id: string;
  title: string;
  message: string;
  audience: AdminNotificationAudience;
  recipientUserId?: string;
  recipientName?: string;
  priority: AdminNotificationPriority;
  channels: AdminNotificationChannel[];
  adminName: string;
  readByUserIds: string[];
  createdAt: string;
};
