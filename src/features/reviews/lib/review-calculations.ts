import type { Review, ReviewSummary } from "@/features/reviews/types";

export function calculateAverageRating(reviews: Review[]): number {
  if (reviews.length === 0) {
    return 0;
  }

  const total = reviews.reduce((sum, review) => sum + review.rating, 0);

  return Math.round((total / reviews.length) * 10) / 10;
}

export function calculateReviewSummary(reviews: Review[]): ReviewSummary {
  return {
    averageRating: calculateAverageRating(reviews),
    totalReviews: reviews.length,
    fiveStarCount: countRating(reviews, 5),
    fourStarCount: countRating(reviews, 4),
    threeStarCount: countRating(reviews, 3),
    twoStarCount: countRating(reviews, 2),
    oneStarCount: countRating(reviews, 1),
  };
}

export function getReviewsForUser(userId: string, reviews: Review[]): Review[] {
  return reviews.filter((review) => review.revieweeId === userId);
}

export function getReviewsByUser(userId: string, reviews: Review[]): Review[] {
  return reviews.filter((review) => review.reviewerId === userId);
}

function countRating(reviews: Review[], rating: number) {
  return reviews.filter((review) => review.rating === rating).length;
}
