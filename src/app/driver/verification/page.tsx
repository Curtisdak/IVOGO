"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useState } from "react";

import { MobileHeader } from "@/components/layout/mobile-header";
import { MobileShell } from "@/components/layout/mobile-shell";
import { MotionSection } from "@/components/shared/motion-section";
import { buttonVariants } from "@/components/ui/button";
import { DriverStatusCard } from "@/features/drivers/components/driver-status-card";
import { VerificationStepCard } from "@/features/drivers/components/verification-step-card";
import {
  readDriverProfile,
  updateDriverStatus,
} from "@/features/drivers/lib/driver-storage";
import { mockDriverProfile } from "@/features/drivers/mock-driver";
import type { DriverProfile, DriverStatus } from "@/features/drivers/types";
import {
  readVehicle,
  readVehiclePhotos,
} from "@/features/vehicles/lib/vehicle-storage";
import type { Vehicle, VehiclePhotos } from "@/features/vehicles/types";
import { cn } from "@/lib/utils";

export default function DriverVerificationPage() {
  const router = useRouter();
  const [profile, setProfile] = useState<DriverProfile>(mockDriverProfile);
  const [vehicle, setVehicle] = useState<Vehicle | null>(null);
  const [vehiclePhotos, setVehiclePhotos] = useState<VehiclePhotos>({
    hasVehiclePhotos: false,
    photoNames: [],
    uploadedAt: "",
  });

  useEffect(() => {
    const timeoutId = window.setTimeout(() => {
      setProfile(readDriverProfile());
      setVehicle(readVehicle());
      setVehiclePhotos(readVehiclePhotos());
    }, 0);

    return () => window.clearTimeout(timeoutId);
  }, []);

  const steps = useMemo(() => {
    const hasLicense = Boolean(profile.license?.hasLicensePhoto);
    const hasVehicle = Boolean(vehicle);
    const hasPlate = Boolean(vehicle?.plateNumber);
    const hasPhotos = vehiclePhotos.hasVehiclePhotos;
    const validationDone =
      profile.status === "PENDING_REVIEW" || profile.status === "VERIFIED";

    return [
      {
        title: "Téléphone vérifié",
        description: "Votre numéro est prêt pour recevoir les voyageurs.",
        completed: profile.hasPhoneVerified,
      },
      {
        title: "Photo de profil",
        description: "Profil voyageur utilisé pour cette démo.",
        completed: profile.hasProfilePhoto,
      },
      {
        title: "Permis de conduire",
        description: "Ajoutez une photo claire et les informations du permis.",
        completed: hasLicense,
        href: "/driver/license",
      },
      {
        title: "Informations véhicule",
        description: "Marque, modèle, couleur, plaque et nombre de places.",
        completed: hasVehicle,
        href: "/driver/vehicle",
      },
      {
        title: "Photos du véhicule",
        description: "Aidez les voyageurs à reconnaître votre voiture.",
        completed: hasPhotos,
        href: "/driver/vehicle/photos",
      },
      {
        title: "Plaque d’immatriculation",
        description: "Elle sera vérifiée avec vos informations véhicule.",
        completed: hasPlate,
      },
      {
        title: "Validation IvoGo",
        description: "Un badge Conducteur vérifié sera affiché après validation.",
        completed: validationDone,
      },
    ];
  }, [profile, vehicle, vehiclePhotos]);

  const completedSteps = steps.filter((step) => step.completed).length;
  const requiredStepsComplete = Boolean(
    profile.license?.hasLicensePhoto && vehicle && vehiclePhotos.hasVehiclePhotos
  );
  const displayStatus: DriverStatus =
    profile.status === "NOT_STARTED" && completedSteps > 2
      ? "IN_PROGRESS"
      : profile.status;
  const nextStepHref =
    steps.find((step) => step.href && !step.completed)?.href ??
    "/driver/dashboard";

  function submitForReview() {
    updateDriverStatus("PENDING_REVIEW");
    router.push("/driver/dashboard");
  }

  return (
    <MobileShell>
      <MobileHeader backHref="/driver/become" title="Vérification" />
      <div className="space-y-5 px-5 pb-8 pt-2">
        <MotionSection>
          <p className="text-sm font-semibold text-ivogo-orange">Conducteur</p>
          <h1 className="mt-2 text-3xl font-semibold leading-9 text-ivogo-black">
            Vérification conducteur
          </h1>
          <p className="mt-3 text-sm leading-6 text-slate-500">
            Complétez ces étapes avant de publier des trajets.
          </p>
        </MotionSection>

        <MotionSection delay={0.08}>
          <DriverStatusCard
            status={displayStatus}
            completedSteps={completedSteps}
            totalSteps={steps.length}
          />
        </MotionSection>

        <MotionSection delay={0.16} className="grid gap-3">
          {steps.map((step) => (
            <VerificationStepCard key={step.title} {...step} />
          ))}
        </MotionSection>

        <MotionSection delay={0.24} className="grid gap-3">
          {requiredStepsComplete ? (
            <button
              type="button"
              onClick={submitForReview}
              className={cn(
                buttonVariants({ size: "lg" }),
                "h-12 rounded-lg bg-ivogo-orange text-base font-semibold text-ivogo-black hover:bg-orange-400"
              )}
            >
              Envoyer pour validation
            </button>
          ) : (
            <Link
              href={nextStepHref}
              className={cn(
                buttonVariants({ size: "lg" }),
                "h-12 rounded-lg bg-ivogo-orange text-base font-semibold text-ivogo-black hover:bg-orange-400"
              )}
            >
              Continuer la vérification
            </Link>
          )}
        </MotionSection>
      </div>
    </MobileShell>
  );
}
