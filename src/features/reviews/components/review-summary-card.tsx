import { Star } from "lucide-react";

import { StarRatingDisplay } from "@/features/reviews/components/star-rating-display";
import type { ReviewSummary } from "@/features/reviews/types";

type ReviewSummaryCardProps = {
  summary: ReviewSummary;
};

export function ReviewSummaryCard({ summary }: ReviewSummaryCardProps) {
  const rows = [
    { label: "5 étoiles", value: summary.fiveStarCount },
    { label: "4 étoiles", value: summary.fourStarCount },
    { label: "3 étoiles", value: summary.threeStarCount },
    { label: "2 étoiles", value: summary.twoStarCount },
    { label: "1 étoile", value: summary.oneStarCount },
  ];

  return (
    <section className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
      <div className="flex items-center justify-between gap-3">
        <div>
          <p className="font-semibold text-ivogo-black">Résumé des avis</p>
          <p className="mt-1 text-sm text-slate-500">
            {summary.totalReviews} avis reçu{summary.totalReviews > 1 ? "s" : ""}
          </p>
        </div>
        <div className="flex size-12 items-center justify-center rounded-lg bg-orange-50 text-ivogo-orange">
          <Star className="size-6 fill-ivogo-orange" aria-hidden="true" />
        </div>
      </div>
      <div className="mt-4">
        <StarRatingDisplay rating={summary.averageRating} size="md" />
      </div>
      <div className="mt-4 grid gap-2">
        {rows.map((row) => (
          <div
            key={row.label}
            className="flex items-center justify-between gap-3 text-sm"
          >
            <span className="text-slate-500">{row.label}</span>
            <span className="font-semibold text-ivogo-black">{row.value}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
