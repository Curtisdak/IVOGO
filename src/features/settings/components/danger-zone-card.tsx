"use client";

import { LogOut, Trash2 } from "lucide-react";
import { useState } from "react";

import { Button } from "@/components/ui/button";

export function DangerZoneCard() {
  const [signedOut, setSignedOut] = useState(false);

  return (
    <section className="rounded-lg border border-red-100 bg-white p-4 shadow-sm">
      <p className="font-semibold text-ivogo-black">Zone sensible</p>
      <p className="mt-2 text-sm leading-5 text-slate-500">
        La suppression de compte sera disponible après l&apos;intégration du
        backend.
      </p>
      <div className="mt-4 grid gap-2">
        <Button
          type="button"
          variant="outline"
          size="lg"
          onClick={() => setSignedOut(true)}
          className="h-11 border-slate-200 bg-white"
        >
          <LogOut className="size-4" aria-hidden="true" />
          Se déconnecter
        </Button>
        <Button
          type="button"
          variant="outline"
          size="lg"
          disabled
          className="h-11 border-red-100 bg-red-50 text-red-600"
        >
          <Trash2 className="size-4" aria-hidden="true" />
          Supprimer mon compte
        </Button>
      </div>
      {signedOut ? (
        <p className="mt-3 rounded-lg bg-slate-100 p-3 text-sm text-slate-500">
          Déconnexion simulée pour le prototype.
        </p>
      ) : null}
    </section>
  );
}
