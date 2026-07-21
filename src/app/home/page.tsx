import Link from "next/link";
import {
  CalendarDays,
  MapPin,
  MessageCircle,
  Search,
  ShieldCheck,
  UserRound,
  WalletCards,
} from "lucide-react";

import { MobileShell } from "@/components/layout/mobile-shell";
import { IvoGoLogo } from "@/components/shared/ivogo-logo";
import { MotionSection } from "@/components/shared/motion-section";
import { TripCard } from "@/components/shared/trip-card";
import { buttonVariants } from "@/components/ui/button";
import { formatPrice, mockTrips } from "@/features/trips/mock-trips";
import { NotificationBell } from "@/features/users/components/notification-bell";
import { cn } from "@/lib/utils";

const highlights = [
  { label: "Conducteurs verifies", Icon: ShieldCheck },
  { label: "Chat en groupe", Icon: MessageCircle },
  { label: "Ivo Credit", Icon: WalletCards },
];

export default function HomePage() {
  return (
    <MobileShell withBottomNav contentClassName="px-5 pb-6 pt-6">
      <MotionSection className="flex items-center justify-between">
        <IvoGoLogo />
        <NotificationBell />
      </MotionSection>

      <MotionSection delay={0.06} className="mt-8">
        <p className="text-sm font-semibold text-ivogo-orange">Bonjour, Jean</p>
        <h1 className="mt-2 text-3xl font-semibold leading-9 text-ivogo-black">
          Ou allez-vous aujourd&apos;hui ?
        </h1>
        <p className="mt-2 text-sm leading-6 text-slate-600">
          Trouvez un trajet fiable et partagez les frais de route.
        </p>
      </MotionSection>

      <MotionSection delay={0.12}>
        <section className="ivogo-card mt-6 p-4">
          <div className="grid gap-3">
            <SearchLine
              Icon={MapPin}
              label="Depart"
              value="Abidjan, Cocody"
              tone="orange"
            />
            <SearchLine
              Icon={MapPin}
              label="Arrivee"
              value="Yamoussoukro"
              tone="green"
            />
            <SearchLine
              Icon={CalendarDays}
              label="Date"
              value="Sam. 25 mai"
              tone="slate"
            />
            <SearchLine
              Icon={UserRound}
              label="Passagers"
              value="1 passager"
              tone="slate"
            />
          </div>
          <Link
            href="/trips"
            className={cn(
              buttonVariants({ size: "lg" }),
              "mt-5 h-12 w-full rounded-lg bg-ivogo-orange text-base font-semibold text-ivogo-black hover:bg-orange-400"
            )}
          >
            <Search className="size-5" aria-hidden="true" />
            Rechercher un trajet
          </Link>
        </section>
      </MotionSection>

      <MotionSection delay={0.18} className="mt-8">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-xl font-semibold text-ivogo-black">Trajets populaires</h2>
          <Link href="/trips" className="text-sm font-semibold text-ivogo-orange">
            Voir tout
          </Link>
        </div>
        <div className="grid gap-4">
          {mockTrips.slice(0, 2).map((trip) => (
            <TripCard
              key={trip.id}
              href={`/trips/${trip.id}`}
              from={trip.fromCity}
              to={trip.toCity}
              departureArea={trip.departureArea}
              arrivalArea={trip.arrivalArea}
              departureTime={trip.departureTime}
              arrivalTime={trip.arrivalTime}
              duration={trip.estimatedDuration}
              price={formatPrice(trip.pricePerSeat)}
              seats={`${trip.availableSeats} places`}
              availableSeats={trip.availableSeats}
              totalSeats={trip.totalSeats}
              driverName={trip.driver.firstName}
              driverLastInitial={trip.driver.lastInitial}
              driverRating={trip.driver.rating}
              completedTrips={trip.driver.completedTrips}
              isVerified={trip.driver.isVerified}
              perks={trip.perks}
            />
          ))}
        </div>
      </MotionSection>

      <MotionSection delay={0.24} className="mt-8 grid grid-cols-3 gap-3">
        {highlights.map(({ label, Icon }) => (
          <div key={label} className="ivogo-card p-3 text-center">
            <Icon className="mx-auto size-5 text-ivogo-green" aria-hidden="true" />
            <p className="mt-2 text-xs font-semibold leading-4 text-slate-600">{label}</p>
          </div>
        ))}
      </MotionSection>
    </MobileShell>
  );
}

function SearchLine({
  Icon,
  label,
  value,
  tone,
}: {
  Icon: typeof MapPin;
  label: string;
  value: string;
  tone: "orange" | "green" | "slate";
}) {
  return (
    <div className="flex items-center gap-3 rounded-lg bg-slate-50 p-3">
      <Icon
        className={cn(
          "size-5",
          tone === "orange" && "text-ivogo-orange",
          tone === "green" && "text-ivogo-green",
          tone === "slate" && "text-slate-500"
        )}
        aria-hidden="true"
      />
      <div>
        <p className="text-xs font-semibold uppercase text-slate-400">{label}</p>
        <p className="text-sm font-semibold text-ivogo-black">{value}</p>
      </div>
    </div>
  );
}
