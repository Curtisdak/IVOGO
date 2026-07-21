import type { AppSettings } from "@/features/settings/types";

export const defaultAppSettings: AppSettings = {
  language: "fr",
  notifications: {
    reservationUpdates: true,
    tripReminders: true,
    chatMessages: true,
    driverUpdates: true,
    promotions: false,
  },
  privacy: {
    showProfilePhotoToConfirmedTripsOnly: true,
    allowRatingAfterTrips: true,
  },
};
