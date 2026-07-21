import {
  initialMockAdminDrivers,
  initialMockAdminNotifications,
  initialMockAdminUsers,
  initialReviewModeration,
  initialTripModeration,
} from "@/features/admin/mock-admin";
import type {
  AdminAction,
  AdminDriverRecord,
  AdminNotification,
  AdminUserRecord,
  AdminUserStatus,
  ReviewModerationStatus,
  TripModerationStatus,
} from "@/features/admin/types";
import type { DriverStatus } from "@/features/drivers/types";
import {
  readDriverProfile,
  updateDriverStatus,
} from "@/features/drivers/lib/driver-storage";
import { readUserProfile } from "@/features/users/lib/user-storage";
import {
  readVehicle,
  readVehiclePhotos,
} from "@/features/vehicles/lib/vehicle-storage";

const ADMIN_LOGIN_KEY = "ivogo_admin_demo_logged_in";
const ADMIN_SEEDED_KEY = "ivogo.adminSeeded";
const ADMIN_DRIVERS_KEY = "ivogo.adminDrivers";
const ADMIN_USERS_KEY = "ivogo.adminUsers";
const ADMIN_ACTIONS_KEY = "ivogo.adminActions";
const ADMIN_REVIEW_STATES_KEY = "ivogo.adminReviewStates";
const ADMIN_TRIP_STATES_KEY = "ivogo.adminTripStates";
const ADMIN_NOTIFICATIONS_KEY = "ivogo.adminNotifications";

export function isAdminDemoLoggedIn() {
  return typeof window !== "undefined" && window.localStorage.getItem(ADMIN_LOGIN_KEY) === "true";
}

export function setAdminDemoLoggedIn(loggedIn: boolean) {
  if (typeof window === "undefined") return;
  if (loggedIn) window.localStorage.setItem(ADMIN_LOGIN_KEY, "true");
  else window.localStorage.removeItem(ADMIN_LOGIN_KEY);
}

export function readAdminDrivers(): AdminDriverRecord[] {
  if (typeof window === "undefined") return initialMockAdminDrivers;
  seedMockAdminDataOnce();
  return mergeCurrentDriver(
    readStoredValue(ADMIN_DRIVERS_KEY, initialMockAdminDrivers)
  );
}

export function readAdminDriverById(driverId: string) {
  return readAdminDrivers().find((driver) => driver.id === driverId) ?? null;
}

export function updateAdminDriverStatus(
  driverId: string,
  status: DriverStatus,
  rejectionReason?: string
) {
  const drivers = readAdminDrivers().map((driver) =>
    driver.id === driverId
      ? { ...driver, status, rejectionReason: rejectionReason || undefined }
      : driver
  );
  writeStoredValue(ADMIN_DRIVERS_KEY, drivers);
  const currentUser = readUserProfile();
  if (driverId === currentUser.id) {
    updateDriverStatus(status);
  }
}

export function readAdminUsers(): AdminUserRecord[] {
  if (typeof window === "undefined") return initialMockAdminUsers;
  seedMockAdminDataOnce();
  return mergeCurrentUser(
    readStoredValue(ADMIN_USERS_KEY, initialMockAdminUsers)
  );
}

export function readAdminUserById(userId: string) {
  return readAdminUsers().find((user) => user.id === userId) ?? null;
}

export function updateAdminUser(
  userId: string,
  status: AdminUserStatus,
  internalNote?: string
) {
  const users = readAdminUsers().map((user) =>
    user.id === userId ? { ...user, status, internalNote } : user
  );
  writeStoredValue(ADMIN_USERS_KEY, users);
}

export function readAdminActions(): AdminAction[] {
  if (typeof window === "undefined") return [];
  seedMockAdminDataOnce();
  return readStoredValue<AdminAction[]>(ADMIN_ACTIONS_KEY, []);
}

export function addAdminAction(action: AdminAction) {
  if (typeof window === "undefined") return;
  // In production, admin actions must be stored in an audit log table with secure admin identity.
  writeStoredValue(ADMIN_ACTIONS_KEY, [action, ...readAdminActions()]);
}

export function readReviewModerationStates() {
  if (typeof window === "undefined") return initialReviewModeration;
  seedMockAdminDataOnce();
  return readStoredValue<Record<string, ReviewModerationStatus>>(
    ADMIN_REVIEW_STATES_KEY,
    initialReviewModeration
  );
}

export function updateReviewModerationState(
  reviewId: string,
  status: ReviewModerationStatus
) {
  writeStoredValue(ADMIN_REVIEW_STATES_KEY, {
    ...readReviewModerationStates(),
    [reviewId]: status,
  });
}

export function readTripModerationStates() {
  if (typeof window === "undefined") return initialTripModeration;
  seedMockAdminDataOnce();
  return readStoredValue<Record<string, TripModerationStatus>>(
    ADMIN_TRIP_STATES_KEY,
    initialTripModeration
  );
}

export function updateTripModerationState(
  tripId: string,
  status: TripModerationStatus
) {
  writeStoredValue(ADMIN_TRIP_STATES_KEY, {
    ...readTripModerationStates(),
    [tripId]: status,
  });
}

export function readAdminNotifications(): AdminNotification[] {
  if (typeof window === "undefined") return initialMockAdminNotifications;
  seedMockAdminDataOnce();
  return readStoredValue(ADMIN_NOTIFICATIONS_KEY, initialMockAdminNotifications);
}

export function addAdminNotification(notification: AdminNotification) {
  if (typeof window === "undefined") return;
  // In production, notification delivery and targeting must be authorized and stored server-side.
  writeStoredValue(ADMIN_NOTIFICATIONS_KEY, [
    notification,
    ...readAdminNotifications(),
  ]);
}

export function readNotificationsForUser(params: {
  userId: string;
  roles: Array<"TRAVELER" | "DRIVER">;
}) {
  return readAdminNotifications().filter((notification) => {
    if (!notification.channels.includes("IN_APP")) return false;
    if (notification.audience === "ALL") return true;
    if (notification.audience === "USER") {
      return notification.recipientUserId === params.userId;
    }
    if (notification.audience === "TRAVELERS") {
      return params.roles.includes("TRAVELER");
    }
    return params.roles.includes("DRIVER");
  });
}

export function markAdminNotificationRead(
  notificationId: string,
  userId: string
) {
  const notifications = readAdminNotifications().map((notification) =>
    notification.id === notificationId &&
    !notification.readByUserIds.includes(userId)
      ? {
          ...notification,
          readByUserIds: [...notification.readByUserIds, userId],
        }
      : notification
  );
  writeStoredValue(ADMIN_NOTIFICATIONS_KEY, notifications);
}

function seedMockAdminDataOnce() {
  if (typeof window === "undefined" || window.localStorage.getItem(ADMIN_SEEDED_KEY)) return;
  writeStoredValue(ADMIN_DRIVERS_KEY, initialMockAdminDrivers);
  writeStoredValue(ADMIN_USERS_KEY, initialMockAdminUsers);
  writeStoredValue(ADMIN_ACTIONS_KEY, []);
  writeStoredValue(ADMIN_REVIEW_STATES_KEY, initialReviewModeration);
  writeStoredValue(ADMIN_TRIP_STATES_KEY, initialTripModeration);
  writeStoredValue(ADMIN_NOTIFICATIONS_KEY, initialMockAdminNotifications);
  window.localStorage.setItem(ADMIN_SEEDED_KEY, "true");
}

function readStoredValue<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  try {
    const rawValue = window.localStorage.getItem(key);
    return rawValue ? (JSON.parse(rawValue) as T) : fallback;
  } catch {
    return fallback;
  }
}

function writeStoredValue<T>(key: string, value: T) {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(key, JSON.stringify(value));
}

function mergeCurrentDriver(drivers: AdminDriverRecord[]) {
  const profile = readDriverProfile();
  if (profile.status === "NOT_STARTED") return drivers;

  const user = readUserProfile();
  if (drivers.some((driver) => driver.id === user.id)) return drivers;

  const vehicle = readVehicle();
  const photos = readVehiclePhotos();
  const currentDriver: AdminDriverRecord = {
    id: user.id,
    firstName: user.firstName,
    lastName: user.lastName ?? "",
    phone: user.phoneNumber,
    email: user.email || undefined,
    status: profile.status,
    submittedAt: profile.submittedAt,
    license: {
      name: profile.license
        ? `${profile.license.firstName} ${profile.license.lastName}`
        : `${user.firstName} ${user.lastName ?? ""}`.trim(),
      number: profile.license?.licenseNumber ?? "Non renseigné",
      hasPhoto: profile.license?.hasLicensePhoto ?? false,
    },
    vehicle: {
      brand: vehicle?.brand ?? "Non renseignée",
      model: vehicle?.model ?? "Non renseigné",
      color: vehicle?.color ?? "Non renseignée",
      plateNumber: vehicle?.plateNumber ?? "Non renseignée",
      seats: vehicle?.seats ?? 0,
      photoNames: photos.photoNames,
    },
    checks: {
      phoneVerified: profile.hasPhoneVerified,
      profilePhoto: profile.hasProfilePhoto,
      licenseUploaded: profile.license?.hasLicensePhoto ?? false,
      plateProvided: Boolean(vehicle?.plateNumber),
      vehiclePhotos: photos.hasVehiclePhotos,
    },
  };

  return [currentDriver, ...drivers];
}

function mergeCurrentUser(users: AdminUserRecord[]) {
  const currentUser = readUserProfile();
  if (users.some((user) => user.id === currentUser.id)) return users;

  const currentUserRecord: AdminUserRecord = {
    id: currentUser.id,
    name: `${currentUser.firstName} ${currentUser.lastName ?? ""}`.trim(),
    phone: currentUser.phoneNumber,
    phoneVerified: currentUser.phoneVerified,
    email: currentUser.email || undefined,
    roles: currentUser.roles,
    rating: currentUser.travelerStats.rating,
    completedTrips: currentUser.travelerStats.completedTrips,
    reportCount: 0,
    status: "ACTIVE",
    trustNotes: ["Compte local actuel", "Téléphone vérifié"],
  };

  return [currentUserRecord, ...users];
}
