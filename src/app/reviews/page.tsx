"use client";

import Link from "next/link";
import { Car, Star, UserRound } from "lucide-react";
import { useEffect, useState } from "react";

import { MobileHeader } from "@/components/layout/mobile-header";
import { MobileShell } from "@/components/layout/mobile-shell";
import { MotionSection } from "@/components/shared/motion-section";
import { buttonVariants } from "@/components/ui/button";
import { calculateReviewSummary, getReviewsForUser } from "@/features/reviews/lib/review-calculations";
import { readReviews } from "@/features/reviews/lib/review-storage";
import { MOCK_REVIEW_USER_ID } from "@/features/reviews/mock-reviews";
import { ReviewSummaryCard } from "@/features/reviews/components/review-summary-card";
import { TrustScoreCard } from "@/features/reviews/components/trust-score-card";
import type { Review } from "@/features/reviews/types";
import { cn } from "@/lib/utils";

export default function ReviewsPage() {
  const [reviews, setReviews] = useState<Review[]>([]);

  useEffect(() => {
    const timeoutId = window.setTimeout(() => {
      setReviews(readReviews());
    }, 0);

    return () => window.clearTimeout(timeoutId);
  }, []);

  const receivedReviews = getReviewsForUser(MOCK_REVIEW_USER_ID, reviews);
  const summary = calculateReviewSummary(receivedReviews);

  return (
    <MobileShell>
      <MobileHeader backHref="/profile" title="Avis" />
      <div className="space-y-5 px-5 pb-8 pt-2">
        <MotionSection>
          <p className="text-sm font-semibold text-ivogo-orange">Confiance</p>
          <h1 className="mt-2 text-3xl font-semibold leading-9 text-ivogo-black">
            Avis et confiance
          </h1>
          <p className="mt-3 text-sm leading-6 text-slate-500">
            Les avis aident la communauté IvoGo à voyager en sécurité.
          </p>
        </MotionSection>

        <MotionSection delay={0.08}>
          <TrustScoreCard />
        </MotionSection>

        <MotionSection delay={0.16} className="grid gap-3">
          <ExplanationCard
            Icon={Car}
            title="Avis conducteur"
            description="Les voyageurs peuvent noter les conducteurs après un trajet terminé."
          />
          <ExplanationCard
            Icon={UserRound}
            title="Avis voyageur"
            description="Les conducteurs peuvent noter les voyageurs après un trajet terminé."
          />
        </MotionSection>

        <MotionSection delay={0.24}>
          <ReviewSummaryCard summary={summary} />
        </MotionSection>

        <MotionSection delay={0.32}>
          <Link
            href="/reviews/my-reviews"
            className={cn(
              buttonVariants({ size: "lg" }),
              "h-12 w-full rounded-lg bg-ivogo-orange text-base font-semibold text-ivogo-black hover:bg-orange-400"
            )}
          >
            Voir mes avis
          </Link>
        </MotionSection>

        <MotionSection delay={0.4}>
          <p className="rounded-lg bg-slate-100 p-4 text-sm leading-5 text-slate-600">
            Seuls les trajets réellement effectués peuvent recevoir un avis.
          </p>
        </MotionSection>
      </div>
    </MobileShell>
  );
}

function ExplanationCard({
  Icon,
  title,
  description,
}: {
  Icon: typeof Star;
  title: string;
  description: string;
}) {
  return (
    <section className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
      <div className="flex gap-3">
        <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-orange-50 text-ivogo-orange">
          <Icon className="size-5" aria-hidden="true" />
        </div>
        <div>
          <p className="font-semibold text-ivogo-black">{title}</p>
          <p className="mt-1 text-sm leading-5 text-slate-500">
            {description}
          </p>
        </div>
      </div>
    </section>
  );
}
