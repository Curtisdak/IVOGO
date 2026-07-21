import { BadgeCheck } from "lucide-react";

import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import type { UserProfile, UserRole } from "@/features/users/types";
import {
  getRoleLabel,
  getUserFullName,
  getUserInitials,
} from "@/features/users/lib/user-display";

type ProfileHeaderCardProps = {
  profile: UserProfile;
  roles: UserRole[];
};

export function ProfileHeaderCard({ profile, roles }: ProfileHeaderCardProps) {
  return (
    <section className="rounded-lg bg-ivogo-black p-5 text-white">
      <div className="flex items-start gap-4">
        <Avatar className="size-20 border-2 border-white/15">
          <AvatarImage src={profile.profileImageUrl} alt={getUserFullName(profile)} />
          <AvatarFallback className="bg-ivogo-orange text-xl font-semibold text-ivogo-black">
            {getUserInitials(profile)}
          </AvatarFallback>
        </Avatar>
        <div className="min-w-0 flex-1">
          <h1 className="truncate text-2xl font-semibold leading-8">
            {getUserFullName(profile)}
          </h1>
          <p className="mt-1 text-sm text-white/72">{profile.phoneNumber}</p>
          <div className="mt-3 flex flex-wrap gap-2">
            {profile.phoneVerified ? (
              <Badge className="bg-green-50 text-ivogo-green hover:bg-green-50">
                <BadgeCheck className="size-3" aria-hidden="true" />
                Téléphone vérifié
              </Badge>
            ) : null}
            {roles.map((role) => (
              <Badge
                key={role}
                className={
                  role === "DRIVER"
                    ? "bg-orange-50 text-ivogo-orange hover:bg-orange-50"
                    : "bg-white/12 text-white hover:bg-white/12"
                }
              >
                {getRoleLabel(role)}
              </Badge>
            ))}
          </div>
        </div>
      </div>
      <p className="mt-4 text-sm leading-5 text-white/72">
        Un seul compte pour voyager ou conduire.
      </p>
    </section>
  );
}
