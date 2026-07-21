import Link from "next/link";
import { AlertTriangle, CheckCircle2, XCircle } from "lucide-react";

import { buttonVariants } from "@/components/ui/button";
import type { MockQrValidationResult } from "@/features/bookings/lib/mock-qr-validation";
import { formatFCFA } from "@/features/bookings/lib/fees";
import { cn } from "@/lib/utils";

type BoardingResultCardProps = {
  result: MockQrValidationResult;
  tripId: string;
};

export function BoardingResultCard({ result, tripId }: BoardingResultCardProps) {
  if (result.status === "invalid") {
    return (
      <ResultShell
        tone="error"
        title="QR Code invalide"
        description="Ce token ne correspond à aucune réservation confirmée pour ce trajet."
      />
    );
  }

  if (result.status === "already-boarded") {
    return (
      <ResultShell
        tone="warning"
        title="QR Code déjà utilisé"
        description={`${result.passenger.firstName} est déjà marqué comme embarqué.`}
      />
    );
  }

  return (
    <section className="rounded-lg border border-green-100 bg-green-50 p-4">
      <div className="flex gap-3">
        <CheckCircle2 className="size-6 shrink-0 text-ivogo-green" />
        <div>
          <h3 className="font-semibold text-ivogo-black">Réservation valide</h3>
          <p className="mt-1 text-sm text-slate-600">
            {result.passenger.firstName} • {result.passenger.seats} siège
            {result.passenger.seats > 1 ? "s" : ""}
          </p>
          <p className="mt-2 text-sm font-semibold text-ivogo-black">
            À encaisser au départ :{" "}
            {formatFCFA(result.passenger.tripAmountToPayDriver)}
          </p>
          <Link
            href={`/driver/trips/${tripId}`}
            className={cn(
              buttonVariants({ size: "lg" }),
              "mt-4 h-11 rounded-lg bg-ivogo-green text-white hover:bg-green-600"
            )}
          >
            Retour au trajet
          </Link>
        </div>
      </div>
    </section>
  );
}

function ResultShell({
  tone,
  title,
  description,
}: {
  tone: "warning" | "error";
  title: string;
  description: string;
}) {
  const Icon = tone === "warning" ? AlertTriangle : XCircle;

  return (
    <section
      className={
        tone === "warning"
          ? "rounded-lg border border-orange-100 bg-orange-50 p-4"
          : "rounded-lg border border-red-100 bg-red-50 p-4"
      }
    >
      <div className="flex gap-3">
        <Icon
          className={
            tone === "warning"
              ? "size-6 shrink-0 text-ivogo-orange"
              : "size-6 shrink-0 text-red-600"
          }
        />
        <div>
          <h3 className="font-semibold text-ivogo-black">{title}</h3>
          <p className="mt-1 text-sm leading-5 text-slate-600">{description}</p>
        </div>
      </div>
    </section>
  );
}
