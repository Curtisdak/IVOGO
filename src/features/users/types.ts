export type UserRole = "TRAVELER" | "DRIVER";

export type UserProfile = {
  id: string;
  firstName: string;
  lastName?: string;
  phoneNumber: string;
  phoneVerified: boolean;
  email?: string;
  emailVerified?: boolean;
  profileImageUrl?: string;
  profilePhotoFileName?: string;
  city?: string;
  bio?: string;
  roles: UserRole[];
  travelerStats: {
    completedTrips: number;
    rating: number;
    reservationsCount: number;
  };
  driverStats?: {
    completedTrips: number;
    rating: number;
    publishedTrips: number;
  };
  createdAt: string;
};
