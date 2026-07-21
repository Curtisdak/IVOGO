import { AtSign, Camera, CheckCircle2, Phone } from "lucide-react";
import type { LucideIcon } from "lucide-react";

import type { UserProfile } from "@/features/users/types";

type AccountVerificationCardProps = {
  profile: UserProfile;
};

export function AccountVerificationCard({
  profile,
}: AccountVerificationCardProps) {
  return (
    <section className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
      <p className="font-semibold text-ivogo-black">Vérification du compte</p>
      <div className="mt-3 grid gap-2">
        <VerificationRow
          Icon={Phone}
          label="Téléphone vérifié"
          complete={profile.phoneVerified}
        />
        <VerificationRow
          Icon={Camera}
          label="Photo de profil"
          complete={Boolean(profile.profileImageUrl || profile.profilePhotoFileName)}
        />
        <VerificationRow
          Icon={AtSign}
          label="Email facultatif"
          complete={Boolean(profile.email)}
        />
      </div>
      <p className="mt-4 rounded-lg bg-orange-50 p-3 text-sm leading-5 text-slate-600">
        Le téléphone est obligatoire. L&apos;email est facultatif.
      </p>
    </section>
  );
}

function VerificationRow({
  Icon,
  label,
  complete,
}: {
  Icon: LucideIcon;
  label: string;
  complete: boolean;
}) {
  return (
    <div className="flex items-center justify-between gap-3 rounded-lg bg-slate-50 p-3">
      <div className="flex items-center gap-3">
        <Icon className="size-4 text-slate-500" aria-hidden="true" />
        <p className="text-sm font-semibold text-ivogo-black">{label}</p>
      </div>
      <span
        className={
          complete
            ? "inline-flex items-center gap-1 text-xs font-semibold text-ivogo-green"
            : "text-xs font-semibold text-slate-400"
        }
      >
        {complete ? (
          <CheckCircle2 className="size-3" aria-hidden="true" />
        ) : null}
        {complete ? "OK" : "À ajouter"}
      </span>
    </div>
  );
}
