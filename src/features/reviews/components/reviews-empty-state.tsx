import { Star } from "lucide-react";

export function ReviewsEmptyState() {
  return (
    <div className="rounded-lg border border-dashed border-slate-300 bg-white p-6 text-center">
      <div className="mx-auto flex size-12 items-center justify-center rounded-lg bg-orange-50 text-ivogo-orange">
        <Star className="size-6" aria-hidden="true" />
      </div>
      <h3 className="mt-4 text-base font-semibold text-ivogo-black">
        Aucun avis pour le moment.
      </h3>
      <p className="mt-2 text-sm leading-5 text-slate-500">
        Les avis apparaîtront après les trajets terminés.
      </p>
    </div>
  );
}
