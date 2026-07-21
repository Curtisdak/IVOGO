"use client";

import { CheckCircle2 } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { PassengerStatusBadge } from "@/features/bookings/components/passenger-status-badge";
import type { MockPassengerReservation } from "@/features/bookings/mock-passengers";
import { ReviewEligibilityCard } from "@/features/reviews/components/review-eligibility-card";
import { ReviewForm } from "@/features/reviews/components/review-form";
import { canDriverReviewPassenger } from "@/features/reviews/lib/review-eligibility";
import { travelerReviewTags } from "@/features/reviews/lib/review-tags";
import type { Review } from "@/features/reviews/types";

type PassengerReviewCardProps = {
  tripId: string;
  tripStatus: string;
  driverId: string;
  driverName: string;
  passenger: MockPassengerReservation;
  existingReviews: Review[];
  onSubmit: (review: Review) => void;
};

export function PassengerReviewCard({
  tripId,
  tripStatus,
  driverId,
  driverName,
  passenger,
  existingReviews,
  onSubmit,
}: PassengerReviewCardProps) {
  const eligibility = canDriverReviewPassenger({
    tripId,
    driverId,
    passengerId: passenger.id,
    tripStatus,
    bookingStatus: passenger.bookingStatus,
    existingReviews,
  });
  const alreadyReviewed = existingReviews.some(
    (review) =>
      review.tripId === tripId &&
      review.reviewerId === driverId &&
      review.revieweeId === passenger.id
  );

  function submitPassengerReview(values: {
    rating: number;
    tags: string[];
    comment?: string;
  }) {
    onSubmit({
      id: `review-passenger-${tripId}-${passenger.id}-${Date.now().toString(36)}`,
      tripId,
      bookingId: passenger.bookingId,
      reviewerId: driverId,
      reviewerName: driverName,
      reviewerRole: "DRIVER",
      revieweeId: passenger.id,
      revieweeName: passenger.firstName,
      revieweeRole: "TRAVELER",
      rating: values.rating,
      tags: values.tags,
      comment: values.comment,
      createdAt: new Date().toISOString(),
    });
  }

  return (
    <article className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="font-semibold text-ivogo-black">
            {passenger.firstName}
          </p>
          <p className="mt-1 text-sm text-slate-500">
            {passenger.seats} siège{passenger.seats > 1 ? "s" : ""} réservé
            {passenger.seats > 1 ? "s" : ""}
          </p>
        </div>
        <PassengerStatusBadge status={passenger.bookingStatus} />
      </div>

      {alreadyReviewed ? (
        <div className="mt-4 flex items-center gap-2 rounded-lg bg-green-50 p-3 text-sm font-semibold text-ivogo-green">
          <CheckCircle2 className="size-4" aria-hidden="true" />
          Avis déjà envoyé
        </div>
      ) : eligibility.canReview ? (
        <div className="mt-4">
          <ReviewForm
            availableTags={travelerReviewTags}
            submitLabel="Envoyer l'avis"
            onSubmit={submitPassengerReview}
          />
        </div>
      ) : (
        <div className="mt-4">
          <ReviewEligibilityCard eligibility={eligibility} />
          {passenger.bookingStatus !== "BOARDED" &&
          passenger.bookingStatus !== "COMPLETED" ? (
            <Badge className="mt-3 bg-slate-100 text-slate-600 hover:bg-slate-100">
              Ce voyageur n&apos;a pas été embarqué.
            </Badge>
          ) : null}
        </div>
      )}
    </article>
  );
}
