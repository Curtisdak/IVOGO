"use client";

import { CheckCircle2, XCircle } from "lucide-react";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { AdminStatusBadge } from "@/features/admin/components/admin-status-badge";
import type { DriverStatus } from "@/features/drivers/types";

export function DriverVerificationDecisionCard({
  status,
  onApprove,
  onReject,
}: {
  status: DriverStatus;
  onApprove: (note?: string) => void;
  onReject: (reason: string) => void;
}) {
  const [note, setNote] = useState("");
  const [error, setError] = useState<string | null>(null);

  function reject() {
    if (note.trim().length < 5) {
      setError("Ajoutez une raison de rejet suffisamment précise.");
      return;
    }
    onReject(note.trim());
    setError(null);
  }

  return (
    <section className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
      <div className="flex items-center justify-between gap-3">
        <h2 className="font-semibold text-ivogo-black">Décision administrateur</h2>
        <AdminStatusBadge status={status} />
      </div>
      <div className="mt-4 space-y-2">
        <Label htmlFor="driverDecisionNote">Note ou raison de rejet</Label>
        <Textarea
          id="driverDecisionNote"
          value={note}
          onChange={(event) => setNote(event.target.value)}
          className="min-h-24"
          maxLength={500}
          placeholder="Expliquez la décision pour le journal d’audit."
        />
        {error ? <p className="text-sm font-medium text-red-600">{error}</p> : null}
      </div>
      <div className="mt-4 grid gap-2 sm:grid-cols-2">
        <Button type="button" size="lg" onClick={() => onApprove(note.trim() || undefined)} className="bg-ivogo-green text-white hover:bg-green-700">
          <CheckCircle2 className="size-5" aria-hidden="true" />
          Approuver
        </Button>
        <Button type="button" size="lg" variant="destructive" onClick={reject}>
          <XCircle className="size-5" aria-hidden="true" />
          Rejeter
        </Button>
      </div>
      <p className="mt-4 text-xs leading-5 text-slate-500">
        En production, l’approbation mettra à jour le DriverProfile dans Neon PostgreSQL et créera un journal d’audit.
      </p>
    </section>
  );
}
