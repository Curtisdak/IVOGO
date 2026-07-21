export type ReviewerRole = "TRAVELER" | "DRIVER";

export type Review = {
  id: string;
  tripId: string;
  bookingId?: string;
  reviewerId: string;
  reviewerName: string;
  reviewerRole: ReviewerRole;
  revieweeId: string;
  revieweeName: string;
  revieweeRole: ReviewerRole;
  rating: number;
  tags: string[];
  comment?: string;
  createdAt: string;
};

export type ReviewSummary = {
  averageRating: number;
  totalReviews: number;
  fiveStarCount: number;
  fourStarCount: number;
  threeStarCount: number;
  twoStarCount: number;
  oneStarCount: number;
};

export type ReviewEligibility = {
  canReview: boolean;
  reason?: string;
};
