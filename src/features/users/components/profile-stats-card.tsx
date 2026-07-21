import { Star } from "lucide-react";

import type { UserProfile } from "@/features/users/types";

type ProfileStatsCardProps = {
  profile: UserProfile;
};

export function ProfileStatsCard({ profile }: ProfileStatsCardProps) {
  return (
    <section className="grid grid-cols-3 gap-2">
      <StatTile
        label="voyages réalisés"
        value={`${profile.travelerStats.completedTrips}`}
      />
      <StatTile
        label="note moyenne"
        value={profile.travelerStats.rating.toFixed(1)}
        Icon={Star}
      />
      <StatTile
        label="réservations"
        value={`${profile.travelerStats.reservationsCount}`}
      />
    </section>
  );
}

function StatTile({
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
        {Icon ? (
          <Icon className="size-4 fill-ivogo-orange text-ivogo-orange" />
        ) : null}
      </div>
      <p className="mt-1 text-xs leading-4 text-slate-500">{label}</p>
    </div>
  );
}
