"use client";

import { Eye, EyeOff, Flag, Star } from "lucide-react";

import { Button } from "@/components/ui/button";
import { AdminStatusBadge } from "@/features/admin/components/admin-status-badge";
import type { ReviewModerationStatus } from "@/features/admin/types";
import type { Review } from "@/features/reviews/types";

export function ReviewModerationCard({ review, status, onChange }: { review: Review; status: ReviewModerationStatus; onChange: (status: ReviewModerationStatus) => void }) {
  return (
    <article className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
      <div className="flex flex-wrap items-start justify-between gap-3"><div><p className="font-semibold text-ivogo-black">{review.reviewerName} → {review.revieweeName}</p><p className="mt-1 text-xs text-slate-500">Trajet {review.tripId} · {formatDate(review.createdAt)}</p></div><AdminStatusBadge status={status} /></div>
      <div className="mt-3 flex items-center gap-1 text-ivogo-orange">{Array.from({ length: 5 }, (_, index) => <Star key={index} className={`size-4 ${index < review.rating ? "fill-current" : "text-slate-200"}`} aria-hidden="true" />)}</div>
      {review.comment ? <p className="mt-3 text-sm leading-6 text-slate-600">{review.comment}</p> : <p className="mt-3 text-sm text-slate-400">Aucun commentaire.</p>}
      <div className="mt-3 flex flex-wrap gap-1.5">{review.tags.map((tag) => <span key={tag} className="rounded-full bg-slate-100 px-2 py-1 text-xs text-slate-600">{tag}</span>)}</div>
      <div className="mt-4 grid gap-2 border-t border-slate-100 pt-4 sm:grid-cols-3"><Button type="button" variant="outline" size="sm" onClick={() => onChange("FLAGGED")}><Flag className="size-4" aria-hidden="true" />Signaler</Button><Button type="button" variant="destructive" size="sm" onClick={() => onChange("HIDDEN")}><EyeOff className="size-4" aria-hidden="true" />Masquer</Button><Button type="button" variant="outline" size="sm" onClick={() => onChange("VISIBLE")}><Eye className="size-4" aria-hidden="true" />Restaurer</Button></div>
    </article>
  );
}

function formatDate(value: string) { return new Intl.DateTimeFormat("fr-CI", { dateStyle: "medium" }).format(new Date(value)); }
