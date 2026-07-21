import { ShieldCheck } from "lucide-react";

export function TrustScoreCard() {
  return (
    <section className="rounded-lg bg-ivogo-black p-5 text-white">
      <div className="flex items-start gap-3">
        <div className="flex size-12 shrink-0 items-center justify-center rounded-lg bg-ivogo-green text-white">
          <ShieldCheck className="size-6" aria-hidden="true" />
        </div>
        <div>
          <p className="text-lg font-semibold">Score de confiance</p>
          <p className="mt-2 text-sm leading-6 text-white/72">
            Plus vous êtes ponctuel, respectueux et fiable, plus votre profil
            inspire confiance.
          </p>
        </div>
      </div>
      <p className="mt-4 rounded-lg bg-white/10 p-3 text-sm leading-5 text-white/72">
        La ponctualité, le respect et la bonne communication améliorent votre
        réputation.
      </p>
    </section>
  );
}
