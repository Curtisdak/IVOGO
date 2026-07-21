"use client";

import Link from "next/link";
import { Car } from "lucide-react";
import { useEffect, useMemo, useState } from "react";

import { MobileHeader } from "@/components/layout/mobile-header";
import { MobileShell } from "@/components/layout/mobile-shell";
import { DriverMiniCard } from "@/components/shared/driver-mini-card";
import { EmptyState } from "@/components/shared/empty-state";
import { MotionSection } from "@/components/shared/motion-section";
import { buttonVariants } from "@/components/ui/button";
import { getStoredTripStatus } from "@/features/bookings/lib/boarding-storage";
import { ReviewEligibilityCard } from "@/features/reviews/components/review-eligibility-card";
import { ReviewForm } from "@/features/reviews/components/review-form";
import { canTravelerReviewDriver } from "@/features/reviews/lib/review-eligibility";
import { addReview, readReviews } from "@/features/reviews/lib/review-storage";
import { driverReviewTags } from "@/features/reviews/lib/review-tags";
import type { Review } from "@/features/reviews/types";
import { findTripById, type MockTrip } from "@/features/trips/mock-trips";
import { readUserProfile } from "@/features/users/lib/user-storage";
import { getUserFullName } from "@/features/users/lib/user-display";
import { mockUserProfile } from "@/features/users/mock-user";
import type { UserProfile } from "@/features/users/types";
import { cn } from "@/lib/utils";

type RateDriverViewProps = {
  tripId: string;
};

export function RateDriverView({ tripId }: RateDriverViewProps) {
  const [ready, setReady] = useState(false);
  const [trip, setTrip] = useState<MockTrip | null>(null);
  const [profile, setProfile] = useState<UserProfile>(mockUserProfile);
  const [reviews, setReviews] = useState<Review[]>([]);
  const [tripStatus, setTripStatus] = useState("PUBLISHED");
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const timeoutId = window.setTimeout(() => {
      const nextTrip = findTripById(tripId) ?? null;

      setTrip(nextTrip);
      setProfile(readUserProfile());
      setReviews(readReviews());
      setTripStatus(
        getStoredTripStatus(
          tripId,
          tripId === "abj-spy-003" ? "COMPLETED" : "PUBLISHED"
        )
      );
      setReady(true);
    }, 0);

    return () => window.clearTimeout(timeoutId);
  }, [tripId]);

  const eligibility = useMemo(() => {
    if (!trip) {
      return {
        canReview: false,
        reason: "Trajet introuvable.",
      };
    }

    return canTravelerReviewDriver({
      tripId,
      travelerId: profile.id,
      driverId: trip.driver.id,
      tripStatus,
      bookingStatus: tripStatus === "COMPLETED" ? "COMPLETED" : "CONFIRMED",
      existingReviews: reviews,
    });
  }, [profile.id, reviews, trip, tripId, tripStatus]);

  function submitReview(values: {
    rating: number;
    tags: string[];
    comment?: string;
  }) {
    if (!trip || !eligibility.canReview) {
      return;
    }

    const review: Review = {
      id: `review-driver-${tripId}-${Date.now().toString(36)}`,
      tripId,
      reviewerId: profile.id,
      reviewerName: getUserFullName(profile),
      reviewerRole: "TRAVELER",
      revieweeId: trip.driver.id,
      revieweeName: trip.driver.firstName,
      revieweeRole: "DRIVER",
      rating: values.rating,
      tags: values.tags,
      comment: values.comment,
      createdAt: new Date().toISOString(),
    };

    addReview(review);
    setReviews(readReviews());
    setSubmitted(true);
  }

  if (!ready) {
    return (
      <MobileShell>
        <MobileHeader backHref="/reviews" title="Avis" />
        <div className="px-5 py-8 text-sm text-slate-500">
          Chargement de l&apos;avis...
        </div>
      </MobileShell>
    );
  }

  if (!trip) {
    return (
      <MobileShell>
        <MobileHeader backHref="/reviews" title="Avis" />
        <div className="px-5 py-8">
          <EmptyState
            title="Trajet introuvable"
            description="Impossible de charger ce trajet pour laisser un avis."
          />
        </div>
      </MobileShell>
    );
  }

  return (
    <MobileShell>
      <MobileHeader backHref="/reviews" title="Noter le conducteur" />
      <div className="space-y-5 px-5 pb-8 pt-2">
        <MotionSection>
          <p className="text-sm font-semibold text-ivogo-orange">
            {trip.fromCity} → {trip.toCity}
          </p>
          <h1 className="mt-2 text-3xl font-semibold leading-9 text-ivogo-black">
            Noter le conducteur
          </h1>
          <p className="mt-3 text-sm leading-6 text-slate-500">
            Un avis ne peut être envoyé qu&apos;une seule fois par trajet.
          </p>
        </MotionSection>

        <MotionSection delay={0.08}>
          <DriverMiniCard
            firstName={trip.driver.firstName}
            profileImageUrl={trip.driver.profileImageUrl}
            rating={trip.driver.rating}
            completedTrips={trip.driver.completedTrips}
            isVerified={trip.driver.isVerified}
          />
        </MotionSection>

        <MotionSection delay={0.16}>
          <section className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
            <div className="flex gap-3">
              <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-slate-600">
                <Car className="size-5" aria-hidden="true" />
              </div>
              <div>
                <p className="font-semibold text-ivogo-black">
                  {trip.vehicle.color} {trip.vehicle.brand} {trip.vehicle.model}
                </p>
                <p className="mt-1 text-sm text-slate-500">
                  Plaque {trip.vehicle.plateNumber}
                </p>
              </div>
            </div>
          </section>
        </MotionSection>

        <MotionSection delay={0.24}>
          <ReviewEligibilityCard eligibility={eligibility} />
        </MotionSection>

        {submitted ? (
          <MotionSection delay={0.32}>
            <section className="rounded-lg border border-green-100 bg-green-50 p-4">
              <p className="font-semibold text-ivogo-black">
                Merci pour votre avis.
              </p>
              <div className="mt-4 grid gap-2">
                <Link
                  href="/home"
                  className={cn(
                    buttonVariants({ size: "lg" }),
                    "h-11 rounded-lg bg-ivogo-orange text-base font-semibold text-ivogo-black hover:bg-orange-400"
                  )}
                >
                  Retour à l&apos;accueil
                </Link>
                <Link
                  href="/reviews/my-reviews"
                  className={cn(
                    buttonVariants({ variant: "outline", size: "lg" }),
                    "h-11 rounded-lg border-slate-200 bg-white"
                  )}
                >
                  Voir mes avis
                </Link>
              </div>
            </section>
          </MotionSection>
        ) : eligibility.canReview ? (
          <MotionSection delay={0.32}>
            <ReviewForm
              availableTags={driverReviewTags}
              onSubmit={submitReview}
            />
          </MotionSection>
        ) : null}
      </div>
    </MobileShell>
  );
}
