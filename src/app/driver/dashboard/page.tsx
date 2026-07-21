"use client";

import { Car, FileCheck2, ListChecks, PlusCircle, Star } from "lucide-react";
import { useEffect, useState } from "react";

import { MobileHeader } from "@/components/layout/mobile-header";
import { MobileShell } from "@/components/layout/mobile-shell";
import { ActionCard } from "@/components/shared/action-card";
import { MotionSection } from "@/components/shared/motion-section";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { DriverStatusCard } from "@/features/drivers/components/driver-status-card";
import { readDriverProfile } from "@/features/drivers/lib/driver-storage";
import { mockDriverProfile } from "@/features/drivers/mock-driver";
import type { DriverProfile } from "@/features/drivers/types";
import { readDriverTrips } from "@/features/trips/lib/trip-storage";
import type { DriverPublishedTrip } from "@/features/trips/lib/trip-storage";

export default function DriverDashboardPage() {
  const [profile, setProfile] = useState<DriverProfile>(mockDriverProfile);
  const [trips, setTrips] = useState<DriverPublishedTrip[]>([]);

  useEffect(() => {
    const timeoutId = window.setTimeout(() => {
      setProfile(readDriverProfile());
      setTrips(readDriverTrips());
    }, 0);

    return () => window.clearTimeout(timeoutId);
  }, []);

  const statusMessage =
    profile.status === "PENDING_REVIEW"
      ? "Votre profil est en cours de vérification."
      : profile.status === "VERIFIED"
        ? "Vous pouvez publier des trajets."
        : "Complétez votre profil conducteur.";

  return (
    <MobileShell>
      <MobileHeader backHref="/home" title="Conducteur" />
      <div className="space-y-6 px-5 pb-8 pt-2">
        <MotionSection>
          <p className="text-2xl font-semibold text-ivogo-black">
            Bonjour conducteur 👋
          </p>
          <p className="mt-2 text-sm leading-6 text-slate-500">
            {statusMessage}
          </p>
        </MotionSection>

        <MotionSection delay={0.08}>
          <DriverStatusCard
            status={profile.status}
            completedSteps={profile.status === "PENDING_REVIEW" ? 6 : 2}
            totalSteps={7}
          />
        </MotionSection>

        <MotionSection delay={0.16} className="grid grid-cols-3 gap-2">
          <StatCard label="Trajets publiés" value={`${trips.length}`} />
          <StatCard label="Réservations reçues" value="0" />
          <StatCard label="Note moyenne" value="4.8" Icon={Star} />
        </MotionSection>

        <MotionSection delay={0.24} className="grid grid-cols-2 gap-3">
          <ActionCard
            href="/driver/trips/new"
            title="Publier un trajet"
            description="Créer une annonce"
            Icon={PlusCircle}
            tone="orange"
          />
          <ActionCard
            href="/driver/trips"
            title="Mes trajets publiés"
            description="Suivre vos annonces"
            Icon={ListChecks}
            tone="green"
          />
        </MotionSection>

        <MotionSection delay={0.32}>
          <ActionCard
            href="/driver/verification"
            title="Vérification conducteur"
            description="Documents et statut"
            Icon={FileCheck2}
            tone="orange"
          />
        </MotionSection>

        <MotionSection delay={0.4}>
          <Alert className="border-orange-100 bg-orange-50">
            <Car className="size-4" aria-hidden="true" />
            <AlertTitle>Règle V1</AlertTitle>
            <AlertDescription>
              Sur IvoGo V1, les voyageurs paient le prix du trajet directement
              au conducteur au point de départ.
            </AlertDescription>
          </Alert>
        </MotionSection>
      </div>
    </MobileShell>
  );
}

function StatCard({
  label,
  value,
  Icon,
}: {
  label: string;
  value: string;
  Icon?: typeof Star;
}) {
  return (
    <div className="rounded-lg border border-slate-200 bg-white p-3 shadow-sm">
      <div className="flex items-center gap-1">
        <p className="text-xl font-semibold text-ivogo-black">{value}</p>
        {Icon ? <Icon className="size-4 fill-ivogo-orange text-ivogo-orange" /> : null}
      </div>
      <p className="mt-1 text-xs leading-4 text-slate-500">{label}</p>
    </div>
  );
}
