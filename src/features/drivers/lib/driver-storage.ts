import { mockDriverProfile } from "@/features/drivers/mock-driver";
import type {
  DriverLicense,
  DriverProfile,
  DriverStatus,
} from "@/features/drivers/types";

const DRIVER_PROFILE_STORAGE_KEY = "ivogo.driverProfile";

export function readDriverProfile(): DriverProfile {
  if (typeof window === "undefined") {
    return mockDriverProfile;
  }

  try {
    const rawProfile = window.localStorage.getItem(DRIVER_PROFILE_STORAGE_KEY);

    if (!rawProfile) {
      return mockDriverProfile;
    }

    return {
      ...mockDriverProfile,
      ...(JSON.parse(rawProfile) as DriverProfile),
    };
  } catch {
    return mockDriverProfile;
  }
}

export function saveDriverProfile(profile: DriverProfile) {
  if (typeof window === "undefined") {
    return;
  }

  // In production, driver profiles and verification documents will be stored in
  // Neon PostgreSQL through Prisma. localStorage is only for the frontend prototype.
  window.localStorage.setItem(
    DRIVER_PROFILE_STORAGE_KEY,
    JSON.stringify(profile)
  );
}

export function saveDriverLicense(license: DriverLicense) {
  const profile = readDriverProfile();

  saveDriverProfile({
    ...profile,
    status: profile.status === "NOT_STARTED" ? "IN_PROGRESS" : profile.status,
    license,
  });
}

export function updateDriverStatus(status: DriverStatus) {
  const profile = readDriverProfile();

  saveDriverProfile({
    ...profile,
    status,
    submittedAt:
      status === "PENDING_REVIEW" ? new Date().toISOString() : profile.submittedAt,
  });
}
