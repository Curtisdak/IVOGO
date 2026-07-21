"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import type { ChangeEvent } from "react";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { saveVehiclePhotos } from "@/features/vehicles/lib/vehicle-storage";

const photoSections = [
  { id: "front", label: "Photo avant", required: true },
  { id: "back", label: "Photo arrière", required: true },
  { id: "side", label: "Photo côté", required: true },
  { id: "inside", label: "Photo intérieur (optionnel)", required: false },
];

type PhotoState = Record<string, { name: string; previewUrl: string }>;

export function VehiclePhotoUploader() {
  const router = useRouter();
  const [photos, setPhotos] = useState<PhotoState>({});

  function handleFileChange(
    sectionId: string,
    event: ChangeEvent<HTMLInputElement>
  ) {
    const file = event.target.files?.[0];

    if (!file) {
      return;
    }

    setPhotos((current) => ({
      ...current,
      [sectionId]: {
        name: file.name,
        previewUrl: URL.createObjectURL(file),
      },
    }));
  }

  function savePhotos() {
    saveVehiclePhotos({
      hasVehiclePhotos: true,
      photoNames: Object.values(photos).map((photo) => photo.name),
      uploadedAt: new Date().toISOString(),
    });
    router.push("/driver/verification");
  }

  const requiredPhotosReady = photoSections
    .filter((section) => section.required)
    .every((section) => Boolean(photos[section.id]));

  return (
    <div className="space-y-4">
      <Alert className="border-orange-100 bg-orange-50">
        <AlertTitle>Démo</AlertTitle>
        <AlertDescription>
          Les photos ne sont pas encore envoyées à ImageKit.
        </AlertDescription>
      </Alert>

      <div className="grid gap-3">
        {photoSections.map((section) => {
          const photo = photos[section.id];

          return (
            <section
              key={section.id}
              className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm"
            >
              <Label htmlFor={section.id}>{section.label}</Label>
              <Input
                id={section.id}
                type="file"
                accept="image/*"
                className="mt-2 h-11"
                onChange={(event) => handleFileChange(section.id, event)}
              />
              {photo ? (
                <Image
                  src={photo.previewUrl}
                  alt={section.label}
                  width={360}
                  height={180}
                  unoptimized
                  className="mt-3 h-36 w-full rounded-lg object-cover"
                />
              ) : null}
            </section>
          );
        })}
      </div>

      <Button
        type="button"
        disabled={!requiredPhotosReady}
        onClick={savePhotos}
        className="h-12 w-full bg-ivogo-orange text-base font-semibold text-ivogo-black hover:bg-orange-400"
      >
        Enregistrer les photos
      </Button>
    </div>
  );
}
