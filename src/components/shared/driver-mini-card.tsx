import { BadgeCheck, Star } from "lucide-react";

import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";

type DriverMiniCardProps = {
  firstName: string;
  profileImageUrl?: string;
  rating: number;
  completedTrips: number;
  isVerified: boolean;
};

export function DriverMiniCard({
  firstName,
  profileImageUrl,
  rating,
  completedTrips,
  isVerified,
}: DriverMiniCardProps) {
  return (
    <div className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
      <div className="flex items-center gap-4">
        <Avatar className="size-14">
          <AvatarImage src={profileImageUrl} alt={firstName} />
          <AvatarFallback className="bg-ivogo-black text-lg font-semibold text-white">
            {firstName.slice(0, 2).toUpperCase()}
          </AvatarFallback>
        </Avatar>
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2">
            <p className="truncate text-lg font-semibold text-ivogo-black">
              {firstName}
            </p>
            {isVerified ? (
              <BadgeCheck className="size-5 text-ivogo-green" aria-hidden="true" />
            ) : null}
          </div>
          <div className="mt-1 flex items-center gap-1 text-sm text-slate-600">
            <Star className="size-4 fill-ivogo-orange text-ivogo-orange" aria-hidden="true" />
            <span>{rating.toFixed(1)}</span>
            <span>-</span>
            <span>{completedTrips} trajets</span>
          </div>
        </div>
      </div>
      {isVerified ? (
        <Badge className="mt-3 bg-green-50 text-ivogo-green hover:bg-green-50">
          Conducteur verifie IvoGo
        </Badge>
      ) : null}
    </div>
  );
}
