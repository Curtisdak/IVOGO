import {
  mockVehicle,
  mockVehiclePhotos,
} from "@/features/vehicles/mock-vehicle";
import type { Vehicle, VehiclePhotos } from "@/features/vehicles/types";

const VEHICLE_STORAGE_KEY = "ivogo.vehicle";
const VEHICLE_PHOTOS_STORAGE_KEY = "ivogo.vehiclePhotos";

export function readVehicle(): Vehicle | null {
  if (typeof window === "undefined") {
    return mockVehicle;
  }

  try {
    const rawVehicle = window.localStorage.getItem(VEHICLE_STORAGE_KEY);

    return rawVehicle ? (JSON.parse(rawVehicle) as Vehicle) : mockVehicle;
  } catch {
    return mockVehicle;
  }
}

export function saveVehicle(vehicle: Vehicle) {
  if (typeof window === "undefined") {
    return;
  }

  // In production, vehicle data will be stored in Neon PostgreSQL through Prisma.
  // localStorage is only for the frontend prototype.
  window.localStorage.setItem(VEHICLE_STORAGE_KEY, JSON.stringify(vehicle));
}

export function readVehiclePhotos(): VehiclePhotos {
  if (typeof window === "undefined") {
    return mockVehiclePhotos;
  }

  try {
    const rawPhotos = window.localStorage.getItem(VEHICLE_PHOTOS_STORAGE_KEY);

    return rawPhotos ? (JSON.parse(rawPhotos) as VehiclePhotos) : mockVehiclePhotos;
  } catch {
    return mockVehiclePhotos;
  }
}

export function saveVehiclePhotos(photos: VehiclePhotos) {
  if (typeof window === "undefined") {
    return;
  }

  // In production, vehicle images will be uploaded to ImageKit and stored in
  // Neon PostgreSQL through Prisma. localStorage is only for the frontend prototype.
  window.localStorage.setItem(
    VEHICLE_PHOTOS_STORAGE_KEY,
    JSON.stringify(photos)
  );
}
