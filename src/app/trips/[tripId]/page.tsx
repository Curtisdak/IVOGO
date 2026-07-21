import Link from "next/link";
import { CarFront, MessageCircle } from "lucide-react";
import { notFound } from "next/navigation";

import { MobileHeader } from "@/components/layout/mobile-header";
import { MobileShell } from "@/components/layout/mobile-shell";
import { DriverMiniCard } from "@/components/shared/driver-mini-card";
import { MotionSection } from "@/components/shared/motion-section";
import { RoutePreview } from "@/components/shared/route-preview";
import { buttonVariants } from "@/components/ui/button";
import { PaymentExplanation } from "@/features/bookings/components/payment-explanation";
import { TripDetailCard } from "@/features/trips/components/trip-detail-card";
import { TripRules } from "@/features/trips/components/trip-rules";
import { findTripById } from "@/features/trips/mock-trips";
import { cn } from "@/lib/utils";

type TripDetailsPageProps = {
  params: Promise<{
    tripId: string;
  }>;
};

export default async function TripDetailsPage({ params }: TripDetailsPageProps) {
  const { tripId } = await params;
  const trip = findTripById(tripId);

  if (!trip) {
    notFound();
  }

  return (
    <MobileShell>
      <MobileHeader backHref="/trips" title="Details du trajet" />
      <div className="space-y-5 px-5 pb-8 pt-6">
        <MotionSection>
          <TripDetailCard trip={trip} />
        </MotionSection>

        <MotionSection delay={0.08}>
          <RoutePreview
            departure={{
              city: trip.fromCity,
              area: trip.departureArea,
              description: trip.departureDescription,
            }}
            arrival={{
              city: trip.toCity,
              area: trip.arrivalArea,
              description: trip.arrivalDescription,
            }}
          />
        </MotionSection>

        <MotionSection delay={0.16}>
          <DriverMiniCard
            firstName={`${trip.driver.firstName} ${trip.driver.lastInitial ?? ""}`.trim()}
            profileImageUrl={trip.driver.profileImageUrl}
            rating={trip.driver.rating}
            completedTrips={trip.driver.completedTrips}
            isVerified={trip.driver.isVerified}
          />
        </MotionSection>

        <MotionSection delay={0.24}>
          <section className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
            <div className="flex gap-3">
              <div className="flex size-11 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-slate-600">
                <CarFront className="size-5" aria-hidden="true" />
              </div>
              <div>
                <p className="text-sm font-medium text-slate-500">Vehicule</p>
                <h2 className="mt-1 text-lg font-semibold text-ivogo-black">
                  {trip.vehicle.brand} {trip.vehicle.model}
                </h2>
                <p className="mt-1 text-sm text-slate-600">
                  {trip.vehicle.color} - {trip.vehicle.plateNumber}
                </p>
              </div>
            </div>
          </section>
        </MotionSection>

        <MotionSection delay={0.32}>
          <section>
            <h2 className="mb-3 text-lg font-semibold text-ivogo-black">
              Regles du trajet
            </h2>
            <TripRules rules={trip.rules} />
          </section>
        </MotionSection>

        <MotionSection delay={0.4}>
          <PaymentExplanation />
        </MotionSection>

        <MotionSection delay={0.48} className="grid grid-cols-[1fr_1.5fr] gap-3">
          <Link
            href="/messages"
            className={cn(
              buttonVariants({ variant: "outline", size: "lg" }),
              "h-12 rounded-lg bg-white"
            )}
          >
            <MessageCircle className="size-4" aria-hidden="true" />
            Contacter
          </Link>
          <Link
            href={`/trips/${trip.id}/reserve`}
            className={cn(
              buttonVariants({ size: "lg" }),
              "h-12 rounded-lg bg-ivogo-orange text-base font-semibold text-ivogo-black hover:bg-orange-400"
            )}
          >
            Reserver
          </Link>
        </MotionSection>
      </div>
    </MobileShell>
  );
}
