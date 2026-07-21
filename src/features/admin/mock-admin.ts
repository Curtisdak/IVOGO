import type {
  AdminNotification,
  AdminDriverRecord,
  AdminUserRecord,
  ReviewModerationStatus,
  TripModerationStatus,
} from "@/features/admin/types";

export const DEMO_ADMIN_NAME = "Aminata Admin";

export const initialMockAdminNotifications: AdminNotification[] = [
  {
    id: "admin-notification-welcome",
    title: "Rappel avant votre départ",
    message:
      "Présentez votre QR Code au conducteur et payez le prix du trajet directement au point de départ.",
    audience: "ALL",
    priority: "IMPORTANT",
    channels: ["IN_APP"],
    adminName: DEMO_ADMIN_NAME,
    readByUserIds: [],
    createdAt: "2026-07-21T08:00:00.000Z",
  },
];

export const initialMockAdminDrivers: AdminDriverRecord[] = [
  {
    id: "driver-admin-koffi",
    firstName: "Koffi",
    lastName: "Yao",
    phone: "+225 07 08 11 24 30",
    email: "koffi.demo@ivogo.test",
    status: "PENDING_REVIEW",
    submittedAt: "2026-07-20T09:20:00.000Z",
    license: {
      name: "Koffi Yao",
      number: "CI-ABJ-849221",
      hasPhoto: true,
    },
    vehicle: {
      brand: "Toyota",
      model: "Corolla",
      color: "Grise",
      plateNumber: "AB 452 CI",
      seats: 4,
      photoNames: ["avant.jpg", "arriere.jpg", "interieur.jpg"],
    },
    checks: {
      phoneVerified: true,
      profilePhoto: true,
      licenseUploaded: true,
      plateProvided: true,
      vehiclePhotos: true,
    },
  },
  {
    id: "driver-admin-nadia",
    firstName: "Nadia",
    lastName: "Konan",
    phone: "+225 05 44 02 18 76",
    status: "PENDING_REVIEW",
    submittedAt: "2026-07-19T14:05:00.000Z",
    license: {
      name: "Nadia Konan",
      number: "CI-BKE-113580",
      hasPhoto: true,
    },
    vehicle: {
      brand: "Hyundai",
      model: "Tucson",
      color: "Blanche",
      plateNumber: "AA 117 AB",
      seats: 4,
      photoNames: ["profil-gauche.jpg", "habitacle.jpg"],
    },
    checks: {
      phoneVerified: true,
      profilePhoto: true,
      licenseUploaded: true,
      plateProvided: true,
      vehiclePhotos: true,
    },
  },
  {
    id: "driver-admin-issa",
    firstName: "Issa",
    lastName: "Coulibaly",
    phone: "+225 01 72 90 31 48",
    status: "IN_PROGRESS",
    submittedAt: "2026-07-18T11:40:00.000Z",
    license: {
      name: "Issa Coulibaly",
      number: "CI-KGO-553902",
      hasPhoto: true,
    },
    vehicle: {
      brand: "Renault",
      model: "Duster",
      color: "Bleue",
      plateNumber: "AB 903 CI",
      seats: 4,
      photoNames: [],
    },
    checks: {
      phoneVerified: true,
      profilePhoto: true,
      licenseUploaded: true,
      plateProvided: true,
      vehiclePhotos: false,
    },
  },
];

export const initialMockAdminUsers: AdminUserRecord[] = [
  {
    id: "user-jean",
    name: "Jean Kouassi",
    phone: "+225 07 12 34 56 78",
    phoneVerified: true,
    roles: ["TRAVELER"],
    rating: 4.7,
    completedTrips: 31,
    reportCount: 2,
    status: "ACTIVE",
    trustNotes: ["Téléphone vérifié", "Réservations régulières"],
  },
  {
    id: "driver-kouassi",
    name: "Kouassi O.",
    phone: "+225 05 10 22 44 66",
    phoneVerified: true,
    roles: ["TRAVELER", "DRIVER"],
    rating: 4.8,
    completedTrips: 7,
    reportCount: 1,
    status: "WATCHLIST",
    trustNotes: ["Conducteur vérifié", "Annulation récente à examiner"],
  },
  {
    id: "user-awa",
    name: "Awa Koné",
    phone: "+225 01 03 08 20 40",
    phoneVerified: true,
    roles: ["TRAVELER"],
    rating: 4.9,
    completedTrips: 18,
    reportCount: 0,
    status: "ACTIVE",
    trustNotes: ["Historique sans incident"],
  },
  {
    id: "user-suspicious",
    name: "Compte à vérifier",
    phone: "+225 00 00 00 00 00",
    phoneVerified: false,
    roles: ["TRAVELER"],
    rating: 2.4,
    completedTrips: 1,
    reportCount: 4,
    status: "SUSPENDED",
    trustNotes: ["Plusieurs signalements", "Identité non vérifiée"],
  },
];

export const initialReviewModeration: Record<string, ReviewModerationStatus> = {
  "review-driver-koffi-1": "VISIBLE",
  "review-driver-serge-1": "FLAGGED",
  "review-traveler-awa-1": "VISIBLE",
  "review-traveler-jean-1": "VISIBLE",
  "review-current-user-received-1": "VISIBLE",
};

export const initialTripModeration: Record<string, TripModerationStatus> = {
  "abj-yak-001": "NORMAL",
  "abj-yak-002": "NORMAL",
  "abj-yak-003": "NORMAL",
  "bke-abj-004": "NORMAL",
  "abj-dal-005": "UNDER_REVIEW",
  "yak-kgo-006": "NORMAL",
};
