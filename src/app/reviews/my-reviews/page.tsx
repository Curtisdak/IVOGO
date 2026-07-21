"use client";

import { useEffect, useState } from "react";

import { MobileHeader } from "@/components/layout/mobile-header";
import { MobileShell } from "@/components/layout/mobile-shell";
import { MotionSection } from "@/components/shared/motion-section";
import {
  getReviewsByUser,
  getReviewsForUser,
} from "@/features/reviews/lib/review-calculations";
import { readReviews } from "@/features/reviews/lib/review-storage";
import { ReviewCard } from "@/features/reviews/components/review-card";
import { ReviewsEmptyState } from "@/features/reviews/components/reviews-empty-state";
import type { Review } from "@/features/reviews/types";
import { readUserProfile } from "@/features/users/lib/user-storage";
import { mockUserProfile } from "@/features/users/mock-user";
import type { UserProfile } from "@/features/users/types";

export default function MyReviewsPage() {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [profile, setProfile] = useState<UserProfile>(mockUserProfile);

  useEffect(() => {
    const timeoutId = window.setTimeout(() => {
      setProfile(readUserProfile());
      setReviews(readReviews());
    }, 0);

    return () => window.clearTimeout(timeoutId);
  }, []);

  const receivedReviews = getReviewsForUser(profile.id, reviews);
  const givenReviews = getReviewsByUser(profile.id, reviews);

  return (
    <MobileShell>
      <MobileHeader backHref="/reviews" title="Mes avis" />
      <div className="space-y-5 px-5 pb-8 pt-2">
        <MotionSection>
          <p className="text-sm font-semibold text-ivogo-orange">Historique</p>
          <h1 className="mt-2 text-3xl font-semibold leading-9 text-ivogo-black">
            Mes avis
          </h1>
          <p className="mt-3 text-sm leading-6 text-slate-500">
            Consultez les avis reçus et les avis que vous avez donnés.
          </p>
        </MotionSection>

        <MotionSection delay={0.08} className="space-y-3">
          <p className="text-sm font-semibold text-ivogo-black">Reçus</p>
          {receivedReviews.length === 0 ? (
            <ReviewsEmptyState />
          ) : (
            <div className="grid gap-3">
              {receivedReviews.map((review) => (
                <ReviewCard key={review.id} review={review} mode="received" />
              ))}
            </div>
          )}
        </MotionSection>

        <MotionSection delay={0.16} className="space-y-3">
          <p className="text-sm font-semibold text-ivogo-black">Donnés</p>
          {givenReviews.length === 0 ? (
            <ReviewsEmptyState />
          ) : (
            <div className="grid gap-3">
              {givenReviews.map((review) => (
                <ReviewCard key={review.id} review={review} mode="given" />
              ))}
            </div>
          )}
        </MotionSection>
      </div>
    </MobileShell>
  );
}
