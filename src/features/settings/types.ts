export type AppSettings = {
  language: "fr";
  notifications: {
    reservationUpdates: boolean;
    tripReminders: boolean;
    chatMessages: boolean;
    driverUpdates: boolean;
    promotions: boolean;
  };
  privacy: {
    showProfilePhotoToConfirmedTripsOnly: boolean;
    allowRatingAfterTrips: boolean;
  };
};
