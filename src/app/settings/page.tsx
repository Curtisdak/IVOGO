"use client";

import {
  Bell,
  Car,
  CreditCard,
  Info,
  Lock,
  ShieldAlert,
  Star,
  UserPen,
} from "lucide-react";
import { useEffect, useState } from "react";

import { MobileHeader } from "@/components/layout/mobile-header";
import { MobileShell } from "@/components/layout/mobile-shell";
import { MotionSection } from "@/components/shared/motion-section";
import { DangerZoneCard } from "@/features/settings/components/danger-zone-card";
import { SettingsMenuCard } from "@/features/settings/components/settings-menu-card";
import { readDriverProfile } from "@/features/drivers/lib/driver-storage";
import { mockDriverProfile } from "@/features/drivers/mock-driver";
import type { DriverProfile } from "@/features/drivers/types";
import { readUserProfile } from "@/features/users/lib/user-storage";
import { mockUserProfile } from "@/features/users/mock-user";
import type { UserProfile } from "@/features/users/types";

export default function SettingsPage() {
  const [profile, setProfile] = useState<UserProfile>(mockUserProfile);
  const [driverProfile, setDriverProfile] =
    useState<DriverProfile>(mockDriverProfile);

  useEffect(() => {
    const timeoutId = window.setTimeout(() => {
      setProfile(readUserProfile());
      setDriverProfile(readDriverProfile());
    }, 0);

    return () => window.clearTimeout(timeoutId);
  }, []);

  const isDriver =
    profile.roles.includes("DRIVER") || driverProfile.status !== "NOT_STARTED";

  return (
    <MobileShell>
      <MobileHeader backHref="/profile" title="Paramètres" />
      <div className="space-y-5 px-5 pb-8 pt-2">
        <MotionSection>
          <p className="text-sm font-semibold text-ivogo-orange">Compte</p>
          <h1 className="mt-2 text-3xl font-semibold leading-9 text-ivogo-black">
            Paramètres
          </h1>
          <p className="mt-3 text-sm leading-6 text-slate-500">
            Gérez vos préférences et les règles de sécurité IvoGo.
          </p>
        </MotionSection>

        <MotionSection delay={0.08} className="grid gap-2">
          <SettingsMenuCard
            href="/settings/notifications"
            title="Notifications"
            description="SMS, push et alertes importantes"
            Icon={Bell}
          />
          <SettingsMenuCard
            href="/settings/privacy"
            title="Confidentialité et sécurité"
            description="Protection du téléphone, chat et QR Code"
            Icon={Lock}
          />
          <SettingsMenuCard
            href="/profile/edit"
            title="Modifier mon profil"
            description="Photo, ville, bio et email"
            Icon={UserPen}
          />
          <SettingsMenuCard
            href="/credit"
            title="Crédit IvoGo"
            description="Solde et historique"
            Icon={CreditCard}
          />
          <SettingsMenuCard
            href={isDriver ? "/driver/dashboard" : "/driver/become"}
            title={isDriver ? "Tableau conducteur" : "Devenir conducteur"}
            description="Un seul compte pour voyager ou conduire"
            Icon={Car}
          />
          <SettingsMenuCard
            href="/reviews"
            title="Avis et confiance"
            description="Réputation et règles des avis"
            Icon={Star}
          />
          <SettingsMenuCard
            href="/reports"
            title="Aide, signalements et litiges"
            description="Sécurité, incidents et suivi des demandes"
            Icon={ShieldAlert}
          />
          <SettingsMenuCard
            href="/settings/privacy"
            title="À propos d'IvoGo"
            description="IvoGo V1 Prototype"
            Icon={Info}
          />
        </MotionSection>

        <MotionSection delay={0.16}>
          <section className="rounded-lg bg-slate-100 p-3 text-sm font-semibold text-slate-500">
            IvoGo V1 Prototype
          </section>
        </MotionSection>

        <MotionSection delay={0.24}>
          <DangerZoneCard />
        </MotionSection>
      </div>
    </MobileShell>
  );
}
