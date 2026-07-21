import type { Review, ReviewEligibility } from "@/features/reviews/types";

const alreadyReviewedReason =
  "Vous avez déjà laissé un avis pour ce trajet.";
const tripNotCompletedReason = "Vous pourrez noter après la fin du trajet.";
const notBoardedReason =
  "Seuls les voyageurs embarqués peuvent laisser un avis.";

export function canTravelerReviewDriver(params: {
  tripId: string;
  travelerId: string;
  driverId: string;
  tripStatus: string;
  bookingStatus: string;
  existingReviews: Review[];
}): ReviewEligibility {
  if (params.tripStatus !== "COMPLETED") {
    return {
      canReview: false,
      reason: tripNotCompletedReason,
    };
  }

  if (!isBoardedBookingStatus(params.bookingStatus)) {
    return {
      canReview: false,
      reason: notBoardedReason,
    };
  }

  if (
    hasExistingReview({
      tripId: params.tripId,
      reviewerId: params.travelerId,
      revieweeId: params.driverId,
      reviews: params.existingReviews,
    })
  ) {
    return {
      canReview: false,
      reason: alreadyReviewedReason,
    };
  }

  return {
    canReview: true,
  };
}

export function canDriverReviewPassenger(params: {
  tripId: string;
  driverId: string;
  passengerId: string;
  tripStatus: string;
  bookingStatus: string;
  existingReviews: Review[];
}): ReviewEligibility {
  if (params.tripStatus !== "COMPLETED") {
    return {
      canReview: false,
      reason: tripNotCompletedReason,
    };
  }

  if (!isBoardedBookingStatus(params.bookingStatus)) {
    return {
      canReview: false,
      reason: "Ce voyageur n'a pas été embarqué.",
    };
  }

  if (
    hasExistingReview({
      tripId: params.tripId,
      reviewerId: params.driverId,
      revieweeId: params.passengerId,
      reviews: params.existingReviews,
    })
  ) {
    return {
      canReview: false,
      reason: alreadyReviewedReason,
    };
  }

  return {
    canReview: true,
  };
}

function hasExistingReview(params: {
  tripId: string;
  reviewerId: string;
  revieweeId: string;
  reviews: Review[];
}) {
  return params.reviews.some(
    (review) =>
      review.tripId === params.tripId &&
      review.reviewerId === params.reviewerId &&
      review.revieweeId === params.revieweeId
  );
}

function isBoardedBookingStatus(status: string) {
  return status === "BOARDED" || status === "COMPLETED";
}
