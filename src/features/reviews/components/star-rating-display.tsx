import { Star } from "lucide-react";

import { cn } from "@/lib/utils";

type StarRatingDisplayProps = {
  rating: number;
  size?: "sm" | "md";
};

export function StarRatingDisplay({
  rating,
  size = "sm",
}: StarRatingDisplayProps) {
  const roundedRating = Math.round(rating);

  return (
    <div className="flex items-center gap-1">
      {[1, 2, 3, 4, 5].map((item) => (
        <Star
          key={item}
          className={cn(
            size === "md" ? "size-5" : "size-4",
            "text-ivogo-orange",
            item <= roundedRating ? "fill-ivogo-orange" : "fill-transparent"
          )}
          aria-hidden="true"
        />
      ))}
      <span className="ml-1 text-sm font-semibold text-ivogo-black">
        {rating.toFixed(1)}
      </span>
    </div>
  );
}
