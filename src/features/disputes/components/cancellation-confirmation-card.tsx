"use client";

import { CircleHelp, CircleX, Route, Send } from "lucide-react";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import type { CancellationAnswer } from "@/features/disputes/types";
import { cn } from "@/lib/utils";

type CancellationConfirmationCardProps = {
  disabled?: boolean;
  onSubmit: (answer: CancellationAnswer, comment?: string) => void;
};

const options: Array<{
  value: CancellationAnswer;
  label: string;
  description: string;
  Icon: typeof Route;
}> = [
  {
    value: "TRIP_DID_NOT_HAPPEN",
    label: "Non, le trajet n'a pas eu lieu",
    description: "Vous n'avez pas voyagé avec ce conducteur.",
    Icon: CircleX,
  },
  {
    value: "TRIP_HAPPENED",
    label: "Oui, nous avons quand même voyagé",
    description: "Le trajet a eu lieu malgré son annulation dans l'application.",
    Icon: Route,
  },
  {
    value: "NOT_SURE",
    label: "Je ne suis pas sûr",
    description: "Vous ne pouvez pas confirmer les faits avec certitude.",
    Icon: CircleHelp,
  },
];

export function CancellationConfirmationCard({
  disabled = false,
  onSubmit,
}: CancellationConfirmationCardProps) {
  const [answer, setAnswer] = useState<CancellationAnswer | null>(null);
  const [comment, setComment] = useState("");
  const [error, setError] = useState<string | null>(null);

  function submitResponse() {
    if (!answer) {
      setError("Choisissez une réponse avant de continuer.");
      return;
    }

    onSubmit(answer, comment.trim() || undefined);
    setError(null);
  }

  return (
    <section className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
      <h2 className="text-lg font-semibold text-ivogo-black">
        Le trajet a-t-il eu lieu ?
      </h2>
      <div className="mt-4 grid gap-2">
        {options.map((option) => {
          const Icon = option.Icon;
          const selected = answer === option.value;

          return (
            <button
              key={option.value}
              type="button"
              disabled={disabled}
              aria-pressed={selected}
              onClick={() => {
                setAnswer(option.value);
                setError(null);
              }}
              className={cn(
                "flex items-start gap-3 rounded-lg border p-3 text-left transition disabled:opacity-60",
                selected
                  ? "border-ivogo-orange bg-orange-50 ring-2 ring-orange-100"
                  : "border-slate-200"
              )}
            >
              <span
                className={cn(
                  "flex size-9 shrink-0 items-center justify-center rounded-lg",
                  selected ? "bg-ivogo-orange text-ivogo-black" : "bg-slate-100 text-slate-500"
                )}
              >
                <Icon className="size-4" aria-hidden="true" />
              </span>
              <span>
                <span className="block text-sm font-semibold text-ivogo-black">
                  {option.label}
                </span>
                <span className="mt-1 block text-xs leading-5 text-slate-500">
                  {option.description}
                </span>
              </span>
            </button>
          );
        })}
      </div>

      <div className="mt-4 space-y-2">
        <Label htmlFor="cancellationComment">Commentaire (optionnel)</Label>
        <Textarea
          id="cancellationComment"
          value={comment}
          onChange={(event) => setComment(event.target.value)}
          maxLength={500}
          disabled={disabled}
          className="min-h-24"
          placeholder="Ajoutez un détail utile à la vérification."
        />
        <p className="text-right text-xs text-slate-500">{comment.length}/500</p>
      </div>

      {error ? <p className="mt-3 text-sm font-medium text-red-600">{error}</p> : null}

      <Button
        type="button"
        size="lg"
        disabled={disabled}
        onClick={submitResponse}
        className="mt-4 w-full bg-ivogo-orange text-ivogo-black hover:bg-orange-400"
      >
        <Send className="size-5" aria-hidden="true" />
        Envoyer ma réponse
      </Button>
    </section>
  );
}
