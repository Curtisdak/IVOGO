import { CheckCircle2, Lock } from "lucide-react";

import type { ReviewEligibility } from "@/features/reviews/types";

type ReviewEligibilityCardProps = {
  eligibility: ReviewEligibility;
};

export function ReviewEligibilityCard({
  eligibility,
}: ReviewEligibilityCardProps) {
  return (
    <section
      className={
        eligibility.canReview
          ? "rounded-lg border border-green-100 bg-green-50 p-4"
          : "rounded-lg border border-orange-100 bg-orange-50 p-4"
      }
    >
      <div className="flex gap-3">
        {eligibility.canReview ? (
          <CheckCircle2 className="size-6 shrink-0 text-ivogo-green" />
        ) : (
          <Lock className="size-6 shrink-0 text-ivogo-orange" />
        )}
        <div>
          <p className="font-semibold text-ivogo-black">
            {eligibility.canReview ? "Avis disponible" : "Avis indisponible"}
          </p>
          <p className="mt-1 text-sm leading-5 text-slate-600">
            {eligibility.canReview
              ? "Seuls les trajets terminés peuvent recevoir un avis."
              : eligibility.reason}
          </p>
        </div>
      </div>
    </section>
  );
}
