import { ShieldCheck } from "lucide-react";

type PaymentExplanationProps = {
  variant?: "light" | "dark";
};

export function PaymentExplanation({ variant = "light" }: PaymentExplanationProps) {
  const dark = variant === "dark";

  return (
    <section
      className={
        dark
          ? "rounded-lg border border-white/10 bg-white/[0.06] p-4"
          : "rounded-lg border border-orange-100 bg-orange-50 p-4"
      }
    >
      <div className="flex gap-3">
        <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-ivogo-orange text-ivogo-black">
          <ShieldCheck className="size-5" aria-hidden="true" />
        </div>
        <div
          className={
            dark
              ? "space-y-2 text-sm leading-5 text-white/72"
              : "space-y-2 text-sm leading-5 text-slate-700"
          }
        >
          <p>
            Vous payez maintenant uniquement les frais de réservation IvoGo.
          </p>
          <p>
            Le prix du trajet sera payé directement au conducteur au point de
            départ.
          </p>
          <p>
            IvoGo ne collecte pas le prix complet du trajet en V1.
          </p>
        </div>
      </div>
    </section>
  );
}
