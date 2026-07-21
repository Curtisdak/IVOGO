import { mockUserProfile } from "@/features/users/mock-user";
import type { UserProfile } from "@/features/users/types";

const USER_PROFILE_STORAGE_KEY = "ivogo.userProfile";

export function readUserProfile(): UserProfile {
  if (typeof window === "undefined") {
    return mockUserProfile;
  }

  try {
    const rawProfile = window.localStorage.getItem(USER_PROFILE_STORAGE_KEY);

    if (!rawProfile) {
      saveUserProfile(mockUserProfile);
      return mockUserProfile;
    }

    return {
      ...mockUserProfile,
      ...(JSON.parse(rawProfile) as UserProfile),
    };
  } catch {
    return mockUserProfile;
  }
}

export function saveUserProfile(profile: UserProfile) {
  if (typeof window === "undefined") {
    return;
  }

  // In production, this profile will come from Clerk + Neon PostgreSQL via Prisma.
  window.localStorage.setItem(USER_PROFILE_STORAGE_KEY, JSON.stringify(profile));
}
