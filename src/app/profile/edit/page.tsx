"use client";

import { useEffect, useState } from "react";

import { MobileHeader } from "@/components/layout/mobile-header";
import { MobileShell } from "@/components/layout/mobile-shell";
import { MotionSection } from "@/components/shared/motion-section";
import { ProfileForm } from "@/features/users/components/profile-form";
import { readUserProfile } from "@/features/users/lib/user-storage";
import { mockUserProfile } from "@/features/users/mock-user";
import type { UserProfile } from "@/features/users/types";

export default function EditProfilePage() {
  const [profile, setProfile] = useState<UserProfile>(mockUserProfile);

  useEffect(() => {
    const timeoutId = window.setTimeout(() => {
      setProfile(readUserProfile());
    }, 0);

    return () => window.clearTimeout(timeoutId);
  }, []);

  return (
    <MobileShell>
      <MobileHeader backHref="/profile" title="Modifier" />
      <div className="space-y-5 px-5 pb-8 pt-2">
        <MotionSection>
          <p className="text-sm font-semibold text-ivogo-orange">Profil</p>
          <h1 className="mt-2 text-3xl font-semibold leading-9 text-ivogo-black">
            Modifier mon profil
          </h1>
          <p className="mt-3 text-sm leading-6 text-slate-500">
            Le téléphone est obligatoire. L&apos;email est facultatif.
          </p>
        </MotionSection>

        <MotionSection delay={0.08}>
          <ProfileForm profile={profile} />
        </MotionSection>
      </div>
    </MobileShell>
  );
}
