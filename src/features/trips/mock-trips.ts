export type MockTrip = {
  id: string;
  fromCity: string;
  toCity: string;
  departureArea: string;
  arrivalArea: string;
  departureDescription: string;
  arrivalDescription: string;
  departureDate: string;
  departureTime: string;
  arrivalTime: string;
  estimatedDuration: string;
  distanceKm: number;
  pricePerSeat: number;
  availableSeats: number;
  totalSeats: number;
  isConfirmed: boolean;
  perks: string[];
  driver: {
    id: string;
    firstName: string;
    lastInitial?: string;
    profileImageUrl?: string;
    rating: number;
    completedTrips: number;
    isVerified: boolean;
    memberSince: string;
    bio: string;
  };
  vehicle: {
    brand: string;
    model: string;
    color: string;
    plateNumber: string;
    imageUrl?: string;
  };
  rules: {
    allowLuggage: boolean;
    allowSmoking: boolean;
    allowMusic: boolean;
  };
  createdAt: string;
};

export const mockTrips: MockTrip[] = [
  {
    id: "abj-yak-001",
    fromCity: "Abidjan",
    toCity: "Yamoussoukro",
    departureArea: "Cocody",
    arrivalArea: "Gare Routière",
    departureDescription: "Station Shell Riviera",
    arrivalDescription: "Dépose à la gare routière principale.",
    departureDate: "2026-07-25",
    departureTime: "08:00",
    arrivalTime: "11:15",
    estimatedDuration: "3h 15",
    distanceKm: 215,
    pricePerSeat: 2500,
    availableSeats: 3,
    totalSeats: 4,
    isConfirmed: true,
    perks: ["Bagages autorisés", "Départ confirmé", "Wi-Fi à bord"],
    driver: {
      id: "driver-kouassi",
      firstName: "Kouassi",
      lastInitial: "O.",
      rating: 4.8,
      completedTrips: 7,
      isVerified: true,
      memberSince: "2023",
      bio: "Ponctuel, courtois et respectueux. J'aime la musique et les bonnes discussions.",
    },
    vehicle: {
      brand: "Toyota",
      model: "RAV4",
      color: "Blanche",
      plateNumber: "AA · 123 · AB",
    },
    rules: {
      allowLuggage: true,
      allowSmoking: false,
      allowMusic: true,
    },
    createdAt: "2026-07-09T10:00:00.000Z",
  },
  {
    id: "abj-yak-002",
    fromCity: "Abidjan",
    toCity: "Yamoussoukro",
    departureArea: "Yopougon",
    arrivalArea: "Gare Routière",
    departureDescription: "Carrefour Siporex",
    arrivalDescription: "Dépose à la gare routière principale.",
    departureDate: "2026-07-25",
    departureTime: "07:30",
    arrivalTime: "10:30",
    estimatedDuration: "3h 00",
    distanceKm: 212,
    pricePerSeat: 3000,
    availableSeats: 2,
    totalSeats: 4,
    isConfirmed: true,
    perks: ["Bagages autorisés", "Wi-Fi à bord"],
    driver: {
      id: "driver-ami",
      firstName: "Ami",
      lastInitial: "A.",
      rating: 4.7,
      completedTrips: 12,
      isVerified: true,
      memberSince: "2022",
      bio: "Conduite calme, départs ponctuels et ambiance conviviale.",
    },
    vehicle: {
      brand: "Hyundai",
      model: "Tucson",
      color: "Grise",
      plateNumber: "AB · 641 · CI",
    },
    rules: {
      allowLuggage: true,
      allowSmoking: false,
      allowMusic: false,
    },
    createdAt: "2026-07-09T11:30:00.000Z",
  },
  {
    id: "abj-yak-003",
    fromCity: "Abidjan",
    toCity: "Yamoussoukro",
    departureArea: "Marcory",
    arrivalArea: "Gare Routière",
    departureDescription: "Zone 4",
    arrivalDescription: "Dépose à la gare routière principale.",
    departureDate: "2026-07-25",
    departureTime: "09:00",
    arrivalTime: "12:10",
    estimatedDuration: "3h 10",
    distanceKm: 216,
    pricePerSeat: 2800,
    availableSeats: 4,
    totalSeats: 4,
    isConfirmed: true,
    perks: ["Bagages autorisés", "Musique à bord"],
    driver: {
      id: "driver-traore",
      firstName: "Traoré",
      lastInitial: "B.",
      rating: 4.6,
      completedTrips: 15,
      isVerified: true,
      memberSince: "2021",
      bio: "Habitué des trajets interurbains, conduite souple et respect des horaires.",
    },
    vehicle: {
      brand: "Kia",
      model: "Sportage",
      color: "Blanche",
      plateNumber: "AB · 910 · CI",
    },
    rules: {
      allowLuggage: true,
      allowSmoking: false,
      allowMusic: true,
    },
    createdAt: "2026-07-09T12:10:00.000Z",
  },
  {
    id: "bke-abj-004",
    fromCity: "Bouaké",
    toCity: "Abidjan",
    departureArea: "Air France 2",
    arrivalArea: "Adjamé Liberté",
    departureDescription: "Rendez-vous à côté du supermarché du quartier.",
    arrivalDescription: "Dépose au grand carrefour Liberté.",
    departureDate: "2026-07-26",
    departureTime: "08:15",
    arrivalTime: "13:05",
    estimatedDuration: "4h 50",
    distanceKm: 350,
    pricePerSeat: 5500,
    availableSeats: 1,
    totalSeats: 4,
    isConfirmed: true,
    perks: ["Départ confirmé", "Musique à bord"],
    driver: {
      id: "driver-issa",
      firstName: "Issa",
      lastInitial: "K.",
      rating: 4.7,
      completedTrips: 77,
      isVerified: true,
      memberSince: "2022",
      bio: "Voyages réguliers entre Bouaké et Abidjan.",
    },
    vehicle: {
      brand: "Nissan",
      model: "Qashqai",
      color: "Bleue",
      plateNumber: "AB · 300 · CI",
    },
    rules: {
      allowLuggage: false,
      allowSmoking: false,
      allowMusic: true,
    },
    createdAt: "2026-07-09T13:40:00.000Z",
  },
  {
    id: "abj-dal-005",
    fromCity: "Abidjan",
    toCity: "Daloa",
    departureArea: "Abobo Baoulé",
    arrivalArea: "Quartier Commerce",
    departureDescription: "Départ devant la station Total.",
    arrivalDescription: "Arrivée au rond-point principal.",
    departureDate: "2026-07-27",
    departureTime: "07:00",
    arrivalTime: "12:20",
    estimatedDuration: "5h 20",
    distanceKm: 382,
    pricePerSeat: 6500,
    availableSeats: 2,
    totalSeats: 4,
    isConfirmed: false,
    perks: ["Bagages autorisés"],
    driver: {
      id: "driver-marie",
      firstName: "Marie",
      lastInitial: "N.",
      rating: 4.9,
      completedTrips: 143,
      isVerified: true,
      memberSince: "2020",
      bio: "Conductrice régulière, trajets confortables et organisés.",
    },
    vehicle: {
      brand: "Renault",
      model: "Duster",
      color: "Rouge",
      plateNumber: "AB · 756 · CI",
    },
    rules: {
      allowLuggage: true,
      allowSmoking: false,
      allowMusic: false,
    },
    createdAt: "2026-07-09T14:15:00.000Z",
  },
  {
    id: "yak-kgo-006",
    fromCity: "Yamoussoukro",
    toCity: "Korhogo",
    departureArea: "Gare UTB",
    arrivalArea: "Grand marché de Korhogo",
    departureDescription: "Rendez-vous au parking principal de la gare UTB.",
    arrivalDescription: "Dépose près de l'entrée du marché.",
    departureDate: "2026-07-28",
    departureTime: "06:30",
    arrivalTime: "12:15",
    estimatedDuration: "5h 45",
    distanceKm: 410,
    pricePerSeat: 7500,
    availableSeats: 3,
    totalSeats: 4,
    isConfirmed: true,
    perks: ["Bagages autorisés", "Musique à bord"],
    driver: {
      id: "driver-brahima",
      firstName: "Brahima",
      lastInitial: "S.",
      rating: 4.5,
      completedTrips: 41,
      isVerified: true,
      memberSince: "2024",
      bio: "Trajets nord du pays, départs tôt le matin.",
    },
    vehicle: {
      brand: "Peugeot",
      model: "3008",
      color: "Grise",
      plateNumber: "AB · 882 · CI",
    },
    rules: {
      allowLuggage: true,
      allowSmoking: false,
      allowMusic: true,
    },
    createdAt: "2026-07-09T15:00:00.000Z",
  },
];

export function formatPrice(price: number) {
  return new Intl.NumberFormat("fr-CI").format(price) + " FCFA";
}

export function findTripById(tripId: string) {
  return mockTrips.find((trip) => trip.id === tripId);
}
