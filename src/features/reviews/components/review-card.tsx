import { Badge } from "@/components/ui/badge";
import { StarRatingDisplay } from "@/features/reviews/components/star-rating-display";
import type { Review } from "@/features/reviews/types";

type ReviewCardProps = {
  review: Review;
  mode?: "received" | "given";
};

export function ReviewCard({ review, mode = "received" }: ReviewCardProps) {
  const displayName = mode === "received" ? review.reviewerName : review.revieweeName;
  const role = mode === "received" ? review.reviewerRole : review.revieweeRole;

  return (
    <article className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="font-semibold text-ivogo-black">{displayName}</p>
          <p className="mt-1 text-xs text-slate-500">
            {mode === "received" ? "Avis reçu" : "Avis donné"}
          </p>
        </div>
        <Badge
          className={
            role === "DRIVER"
              ? "bg-orange-50 text-ivogo-orange hover:bg-orange-50"
              : "bg-green-50 text-ivogo-green hover:bg-green-50"
          }
        >
          {role === "DRIVER" ? "Conducteur" : "Voyageur"}
        </Badge>
      </div>
      <div className="mt-3">
        <StarRatingDisplay rating={review.rating} />
      </div>
      {review.tags.length > 0 ? (
        <div className="mt-3 flex flex-wrap gap-2">
          {review.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-lg bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-600"
            >
              {tag}
            </span>
          ))}
        </div>
      ) : null}
      {review.comment ? (
        <p className="mt-3 text-sm leading-5 text-slate-600">{review.comment}</p>
      ) : null}
      <p className="mt-3 text-xs text-slate-400">
        {formatReviewDate(review.createdAt)}
      </p>
    </article>
  );
}

function formatReviewDate(value: string) {
  return new Intl.DateTimeFormat("fr-CI", {
    dateStyle: "medium",
  }).format(new Date(value));
}
