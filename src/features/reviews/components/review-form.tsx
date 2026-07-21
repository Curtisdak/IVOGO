"use client";

import { useState } from "react";

import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { filterChatMessage } from "@/features/chat/lib/message-filter";
import { ReviewTagsSelector } from "@/features/reviews/components/review-tags-selector";
import { StarRatingInput } from "@/features/reviews/components/star-rating-input";

type ReviewFormValues = {
  rating: number;
  tags: string[];
  comment?: string;
};

type ReviewFormProps = {
  availableTags: string[];
  submitLabel?: string;
  disabled?: boolean;
  onSubmit: (values: ReviewFormValues) => void;
};

export function ReviewForm({
  availableTags,
  submitLabel = "Envoyer l'avis",
  disabled = false,
  onSubmit,
}: ReviewFormProps) {
  const [rating, setRating] = useState(0);
  const [tags, setTags] = useState<string[]>([]);
  const [comment, setComment] = useState("");
  const [error, setError] = useState<string | null>(null);

  function submitReview() {
    const trimmedComment = comment.trim();

    if (rating < 1 || rating > 5) {
      setError("Choisissez une note entre 1 et 5 étoiles.");
      return;
    }

    if (trimmedComment.length > 300) {
      setError("Le commentaire est limité à 300 caractères.");
      return;
    }

    if (trimmedComment) {
      const filterResult = filterChatMessage(trimmedComment);

      if (!filterResult.allowed && filterResult.reason === "CONTACT_INFO") {
        setError(
          "Les numéros, emails et liens WhatsApp ne sont pas autorisés dans les avis IvoGo."
        );
        return;
      }
    }

    onSubmit({
      rating,
      tags,
      comment: trimmedComment || undefined,
    });
    setError(null);
  }

  return (
    <section className="grid gap-4 rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
      <div className="space-y-2">
        <Label>Note</Label>
        <StarRatingInput value={rating} onChange={setRating} disabled={disabled} />
      </div>

      <div className="space-y-2">
        <Label>Tags</Label>
        <ReviewTagsSelector
          availableTags={availableTags}
          selectedTags={tags}
          onChange={setTags}
          disabled={disabled}
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="reviewComment">Commentaire optionnel</Label>
        <Textarea
          id="reviewComment"
          value={comment}
          onChange={(event) => setComment(event.target.value)}
          maxLength={300}
          disabled={disabled}
          className="min-h-24"
          placeholder="Partagez votre expérience..."
        />
        <p className="text-xs text-slate-500">{comment.length}/300</p>
      </div>

      {error ? (
        <p className="rounded-lg bg-orange-50 p-3 text-sm leading-5 text-slate-700">
          {error}
        </p>
      ) : null}

      <p className="text-xs leading-5 text-slate-500">
        Les numéros, emails et liens WhatsApp sont interdits dans les avis.
      </p>

      <Button
        type="button"
        disabled={disabled}
        onClick={submitReview}
        className="h-11 bg-ivogo-orange text-base font-semibold text-ivogo-black hover:bg-orange-400"
      >
        {submitLabel}
      </Button>
    </section>
  );
}
