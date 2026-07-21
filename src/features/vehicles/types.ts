export type Vehicle = {
  brand: string;
  model: string;
  color: string;
  plateNumber: string;
  seats: number;
  year?: string;
  hasAirConditioning?: boolean;
};

export type VehiclePhotos = {
  hasVehiclePhotos: boolean;
  photoNames: string[];
  uploadedAt: string;
};
