import { initialMockReviews } from "@/features/reviews/mock-reviews";
import type { Review } from "@/features/reviews/types";

const REVIEWS_STORAGE_KEY = "ivogo.reviews";
const REVIEWS_SEEDED_STORAGE_KEY = "ivogo.reviewsSeeded";

export function readReviews(): Review[] {
  if (typeof window === "undefined") {
    return initialMockReviews;
  }

  seedMockReviewsOnce();

  try {
    const rawReviews = window.localStorage.getItem(REVIEWS_STORAGE_KEY);

    return rawReviews ? (JSON.parse(rawReviews) as Review[]) : [];
  } catch {
    return initialMockReviews;
  }
}

export function addReview(review: Review) {
  if (typeof window === "undefined") {
    return;
  }

  // In production, reviews will be stored in Neon PostgreSQL through Prisma and eligibility will be verified server-side.
  const reviews = readReviews();
  const alreadyExists = reviews.some(
    (item) =>
      item.tripId === review.tripId &&
      item.reviewerId === review.reviewerId &&
      item.revieweeId === review.revieweeId
  );

  if (alreadyExists) {
    return;
  }

  writeReviews([review, ...reviews]);
}

function seedMockReviewsOnce() {
  if (typeof window === "undefined") {
    return;
  }

  const seeded = window.localStorage.getItem(REVIEWS_SEEDED_STORAGE_KEY);

  if (seeded) {
    return;
  }

  writeReviews(initialMockReviews);
  window.localStorage.setItem(REVIEWS_SEEDED_STORAGE_KEY, "true");
}

function writeReviews(reviews: Review[]) {
  if (typeof window === "undefined") {
    return;
  }

  window.localStorage.setItem(REVIEWS_STORAGE_KEY, JSON.stringify(reviews));
}
