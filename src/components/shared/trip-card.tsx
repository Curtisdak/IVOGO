import Link from "next/link";
import type { ReactNode } from "react";
import {
  Armchair,
  BadgeCheck,
  Briefcase,
  CarFront,
  Music2,
  Star,
  Wifi,
  Zap,
} from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

type TripCardProps = {
  href?: string;
  from: string;
  to: string;
  departureArea?: string;
  arrivalArea?: string;
  departureDescription?: string;
  arrivalDescription?: string;
  departureTime?: string;
  arrivalTime?: string;
  duration?: string;
  dateTime?: string;
  price: string;
  seats: string;
  availableSeats?: number;
  totalSeats?: number;
  driverName?: string;
  driverLastInitial?: string;
  driverRating?: number;
  completedTrips?: number;
  isVerified?: boolean;
  vehicleLabel?: string;
  ctaLabel?: string;
  time?: string;
  perks?: string[];
};

export function TripCard({
  href,
  from,
  to,
  departureArea,
  arrivalArea,
  departureDescription,
  arrivalDescription,
  departureTime = "08:00",
  arrivalTime = "11:15",
  duration = "3h 15",
  dateTime,
  price,
  seats,
  availableSeats,
  totalSeats,
  driverName,
  driverLastInitial,
  driverRating,
  completedTrips,
  isVerified = false,
  ctaLabel = "Voir les details",
  time,
  perks = ["Bagages autorises", "Depart confirme"],
}: TripCardProps) {
  const displayName = driverName
    ? `${driverName}${driverLastInitial ? ` ${driverLastInitial}` : ""}`
    : "Conducteur";

  const content = (
    <article className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-ivogo-black text-sm font-semibold text-white">
              {displayName.slice(0, 1)}
            </div>
            <div className="min-w-0">
              <h3 className="truncate text-base font-semibold text-ivogo-black">
                {displayName}
              </h3>
              <p className="text-xs text-slate-500">
                {completedTrips ? `${completedTrips} trajets` : "Conducteur"}
                {isVerified ? " · verifie" : ""}
              </p>
            </div>
            {isVerified ? (
              <BadgeCheck className="size-4 shrink-0 text-ivogo-green" aria-hidden="true" />
            ) : null}
          </div>
        </div>
        <div className="text-right">
          <p className="text-lg font-semibold text-ivogo-orange">{price}</p>
          {typeof driverRating === "number" ? (
            <p className="mt-1 inline-flex items-center gap-1 text-xs font-semibold text-slate-600">
              <Star className="size-3.5 fill-ivogo-orange text-ivogo-orange" aria-hidden="true" />
              {driverRating.toFixed(1)}
            </p>
          ) : null}
        </div>
      </div>

      <div className="mt-4 grid grid-cols-[1fr_auto_1fr] items-start gap-3 rounded-lg bg-slate-50 p-3">
        <RouteTime
          time={departureTime}
          city={from}
          area={departureArea}
          description={departureDescription ?? time ?? dateTime}
        />
        <div className="pt-2 text-center text-slate-500">
          <CarFront className="mx-auto size-5" aria-hidden="true" />
          <p className="mt-1 text-xs font-medium">{duration}</p>
        </div>
        <RouteTime
          align="right"
          time={arrivalTime}
          city={to}
          area={arrivalArea}
          description={arrivalDescription}
        />
      </div>

      <div className="mt-3 grid grid-cols-3 gap-2">
        <TripFeature
          icon={<Armchair className="size-4" />}
          label={availableSeats ? `${availableSeats} places` : seats}
        />
        <TripFeature icon={<Briefcase className="size-4" />} label="Bagages" />
        <TripFeature
          icon={featureIcon(perks[1])}
          label={perks[1] ?? (totalSeats ? `${totalSeats} places` : "Confirme")}
        />
      </div>

      {href ? (
        <div className="mt-4 flex h-11 items-center justify-center rounded-lg bg-ivogo-orange text-sm font-semibold text-ivogo-black">
          {ctaLabel}
        </div>
      ) : (
        <Badge className="mt-4 bg-green-50 text-ivogo-green hover:bg-green-50">
          Trajet disponible
        </Badge>
      )}
    </article>
  );

  if (!href) {
    return content;
  }

  return (
    <Link href={href} className="block">
      {content}
    </Link>
  );
}

function RouteTime({
  time,
  city,
  area,
  description,
  align = "left",
}: {
  time: string;
  city: string;
  area?: string;
  description?: string;
  align?: "left" | "right";
}) {
  return (
    <div className={cn("min-w-0", align === "right" && "text-right")}>
      <p className="text-lg font-semibold text-ivogo-green">{time}</p>
      <p className="mt-1 truncate text-sm font-semibold text-ivogo-black">
        {city}
        {area ? `, ${area}` : ""}
      </p>
      {description ? (
        <p className="mt-1 line-clamp-2 text-xs leading-4 text-slate-500">
          {description}
        </p>
      ) : null}
    </div>
  );
}

function TripFeature({ icon, label }: { icon: ReactNode; label: string }) {
  return (
    <div className="flex min-h-9 items-center justify-center gap-1 rounded-lg bg-slate-50 px-2 text-center text-[11px] font-medium text-slate-600">
      {icon}
      <span className="truncate">{label}</span>
    </div>
  );
}

function featureIcon(label?: string) {
  if (label?.toLowerCase().includes("wi-fi")) {
    return <Wifi className="size-4" />;
  }
  if (label?.toLowerCase().includes("musique")) {
    return <Music2 className="size-4" />;
  }
  return <Zap className="size-4 text-ivogo-orange" />;
}
