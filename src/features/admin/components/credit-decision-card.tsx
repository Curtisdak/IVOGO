"use client";

import { CheckCircle2, Clock3, XCircle } from "lucide-react";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import type { DisputeStatus } from "@/features/disputes/types";

export function CreditDecisionCard({ onDecision }: { onDecision: (status: Extract<DisputeStatus, "CREDIT_APPROVED" | "CREDIT_REJECTED" | "UNDER_REVIEW">, note?: string) => void }) {
  const [note, setNote] = useState("");
  return (
    <section className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
      <h2 className="font-semibold text-ivogo-black">Décision sur le Crédit IvoGo</h2>
      <p className="mt-2 text-sm font-medium leading-6 text-slate-700">Le Crédit IvoGo est accordé seulement si le trajet n’a réellement pas eu lieu.</p>
      <div className="mt-4 space-y-2"><Label htmlFor="creditDecisionNote">Note administrateur</Label><Textarea id="creditDecisionNote" value={note} onChange={(event) => setNote(event.target.value)} className="min-h-24" maxLength={500} placeholder="Justification pour le journal d’audit" /></div>
      <div className="mt-4 grid gap-2">
        <Button type="button" onClick={() => onDecision("CREDIT_APPROVED", note.trim() || undefined)} className="bg-ivogo-green text-white hover:bg-green-700"><CheckCircle2 className="size-4" aria-hidden="true" />Approuver le crédit</Button>
        <Button type="button" variant="destructive" onClick={() => onDecision("CREDIT_REJECTED", note.trim() || undefined)}><XCircle className="size-4" aria-hidden="true" />Rejeter le crédit</Button>
        <Button type="button" variant="outline" onClick={() => onDecision("UNDER_REVIEW", note.trim() || undefined)}><Clock3 className="size-4" aria-hidden="true" />Maintenir en examen</Button>
      </div>
      <p className="mt-4 text-xs leading-5 text-slate-500">Dans ce prototype, la décision est auditée mais le portefeuille n’est pas modifié. En production, le crédit sera écrit côté serveur dans le ledger.</p>
    </section>
  );
}
