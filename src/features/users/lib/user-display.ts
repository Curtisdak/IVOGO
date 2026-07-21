import type { DriverStatus } from "@/features/drivers/types";
import type { UserProfile, UserRole } from "@/features/users/types";

export function getUserFullName(profile: UserProfile) {
  return [profile.firstName, profile.lastName].filter(Boolean).join(" ");
}

export function getUserInitials(profile: UserProfile) {
  const firstInitial = profile.firstName.slice(0, 1);
  const lastInitial = profile.lastName?.slice(0, 1) ?? "";

  return `${firstInitial}${lastInitial}`.toUpperCase();
}

export function getRoleLabel(role: UserRole) {
  return role === "DRIVER" ? "Conducteur" : "Voyageur";
}

export function getDriverStatusLabel(status: DriverStatus) {
  const labels: Record<DriverStatus, string> = {
    NOT_STARTED: "Non commencé",
    IN_PROGRESS: "Profil en cours",
    PENDING_REVIEW: "En vérification",
    VERIFIED: "Vérifié",
    REJECTED: "À corriger",
  };

  return labels[status];
}
