"use client";

import { useEffect, useMemo, useState } from "react";

import { MobileHeader } from "@/components/layout/mobile-header";
import { MobileShell } from "@/components/layout/mobile-shell";
import { MotionSection } from "@/components/shared/motion-section";
import { AccountVerificationCard } from "@/features/users/components/account-verification-card";
import { ProfileHeaderCard } from "@/features/users/components/profile-header-card";
import { ProfileMenuList } from "@/features/users/components/profile-menu-list";
import { ProfileStatsCard } from "@/features/users/components/profile-stats-card";
import { RoleStatusCard } from "@/features/users/components/role-status-card";
import { readDriverProfile } from "@/features/drivers/lib/driver-storage";
import { mockDriverProfile } from "@/features/drivers/mock-driver";
import type { DriverProfile } from "@/features/drivers/types";
import { readUserProfile } from "@/features/users/lib/user-storage";
import { mockUserProfile } from "@/features/users/mock-user";
import type { UserProfile, UserRole } from "@/features/users/types";

export default function ProfilePage() {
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

  const effectiveRoles = useMemo<UserRole[]>(() => {
    const roles = new Set<UserRole>(profile.roles);

    if (driverProfile.status !== "NOT_STARTED") {
      roles.add("DRIVER");
    }

    return Array.from(roles);
  }, [driverProfile.status, profile.roles]);

  return (
    <MobileShell withBottomNav>
      <MobileHeader title="Profil" />
      <div className="space-y-5 px-5 pb-8 pt-2">
        <MotionSection>
          <ProfileHeaderCard profile={profile} roles={effectiveRoles} />
        </MotionSection>

        <MotionSection delay={0.08}>
          <ProfileStatsCard profile={profile} />
        </MotionSection>

        <MotionSection delay={0.16}>
          <AccountVerificationCard profile={profile} />
        </MotionSection>

        <MotionSection delay={0.24}>
          <RoleStatusCard roles={effectiveRoles} driverProfile={driverProfile} />
        </MotionSection>

        <MotionSection delay={0.32}>
          <ProfileMenuList />
        </MotionSection>

        <MotionSection delay={0.4}>
          <p className="rounded-lg bg-orange-50 p-4 text-sm leading-5 text-slate-600">
            Les informations sensibles seront sécurisées dans la version
            production.
          </p>
        </MotionSection>
      </div>
    </MobileShell>
  );
}
