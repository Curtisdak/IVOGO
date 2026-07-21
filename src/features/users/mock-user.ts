import type { UserProfile } from "@/features/users/types";

export const mockUserProfile: UserProfile = {
  id: "user-yao-kouame",
  firstName: "Yao",
  lastName: "Kouamé",
  phoneNumber: "+225 07 00 00 00 00",
  phoneVerified: true,
  email: "",
  emailVerified: false,
  city: "Abidjan",
  bio: "",
  roles: ["TRAVELER"],
  travelerStats: {
    completedTrips: 4,
    rating: 4.8,
    reservationsCount: 6,
  },
  createdAt: "2026-07-01T09:00:00.000Z",
};
