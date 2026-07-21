"use client";

import { Star } from "lucide-react";
import { useEffect, useMemo, useState } from "react";

import { AdminEmptyState } from "@/features/admin/components/admin-empty-state";
import { AdminSearchFilter } from "@/features/admin/components/admin-search-filter";
import { ReviewModerationCard } from "@/features/admin/components/review-moderation-card";
import { AdminSectionHeader } from "@/features/admin/components/admin-section-header";
import { AdminShell } from "@/features/admin/components/admin-shell";
import { AdminWarningCard } from "@/features/admin/components/admin-warning-card";
import { decideReviewModeration } from "@/features/admin/lib/admin-actions";
import { matchesAdminSearch } from "@/features/admin/lib/admin-search";
import { readReviewModerationStates } from "@/features/admin/lib/admin-storage";
import type { ReviewModerationStatus } from "@/features/admin/types";
import { readReviews } from "@/features/reviews/lib/review-storage";
import type { Review } from "@/features/reviews/types";

type Filter = "ALL" | ReviewModerationStatus;

export default function AdminReviewsPage() {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [states, setStates] = useState<Record<string, ReviewModerationStatus>>({});
  const [filter, setFilter] = useState<Filter>("ALL");
  const [rating, setRating] = useState("ALL");
  const [search, setSearch] = useState("");
  const [ready, setReady] = useState(false);
  useEffect(() => { const timeoutId = window.setTimeout(() => { setReviews(readReviews()); setStates(readReviewModerationStates()); setReady(true); }, 0); return () => window.clearTimeout(timeoutId); }, []);
  const filtered = useMemo(() => reviews.filter((review) =>
    (filter === "ALL" || (states[review.id] ?? "VISIBLE") === filter) &&
    (rating === "ALL" || review.rating === Number(rating)) &&
    matchesAdminSearch(search, [review.id, review.tripId, review.reviewerName, review.revieweeName, review.comment, ...review.tags])
  ), [filter, rating, reviews, search, states]);
  function moderate(reviewId: string, status: ReviewModerationStatus) { decideReviewModeration({ reviewId, status, note: "Décision depuis la file de modération." }); setStates(readReviewModerationStates()); }
  return (
    <AdminShell><div className="space-y-6"><AdminSectionHeader title="Modération des avis" description="Vérifiez les avis signalés et masquez les contenus abusifs sans supprimer l’historique d’audit." /><AdminWarningCard>Les avis contenant des coordonnées, des abus ou un comportement falsifié doivent être modérés.</AdminWarningCard><AdminSearchFilter search={search} onSearchChange={setSearch} placeholder="Auteur, destinataire, commentaire ou trajet" filters={[
      { label: "Modération", value: filter, onChange: (value) => setFilter(value as Filter), options: [{ value: "ALL", label: "Tous les avis" }, { value: "FLAGGED", label: "Signalés" }, { value: "HIDDEN", label: "Masqués" }, { value: "VISIBLE", label: "Visibles" }] },
      { label: "Note", value: rating, onChange: setRating, options: [{ value: "ALL", label: "Toutes les notes" }, { value: "5", label: "5 étoiles" }, { value: "4", label: "4 étoiles" }, { value: "3", label: "3 étoiles" }, { value: "2", label: "2 étoiles" }, { value: "1", label: "1 étoile" }] },
    ]} />{!ready ? <p className="text-sm text-slate-500">Chargement des avis...</p> : filtered.length === 0 ? <AdminEmptyState title="Aucun avis" description="Aucun avis ne correspond à ces critères." Icon={Star} /> : <div className="grid gap-3 xl:grid-cols-2">{filtered.map((review) => <ReviewModerationCard key={review.id} review={review} status={states[review.id] ?? "VISIBLE"} onChange={(status) => moderate(review.id, status)} />)}</div>}</div></AdminShell>
  );
}
