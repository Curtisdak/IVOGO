import { Ban, Car, CircleDollarSign, RotateCcw } from "lucide-react";
import type { LucideIcon } from "lucide-react";

const rules: Array<{ label: string; Icon: LucideIcon }> = [
  { label: "Non retirable en cash", Icon: Ban },
  { label: "Utilisable uniquement sur IvoGo", Icon: CircleDollarSign },
  { label: "Utilisable uniquement pour les frais de réservation", Icon: RotateCcw },
  { label: "Ne sert pas à payer le conducteur", Icon: Car },
];

export function CreditRulesCard() {
  return (
    <section className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
      <p className="font-semibold text-ivogo-black">Règles V1</p>
      <div className="mt-3 grid gap-2">
        {rules.map(({ label, Icon }) => (
          <div
            key={label}
            className="flex items-center gap-3 rounded-lg bg-slate-50 p-3"
          >
            <div className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-orange-50 text-ivogo-orange">
              <Icon className="size-4" aria-hidden="true" />
            </div>
            <p className="text-sm font-semibold text-ivogo-black">{label}</p>
          </div>
        ))}
      </div>
      <div className="mt-4 space-y-2 rounded-lg bg-slate-100 p-3 text-sm leading-5 text-slate-600">
        <p>
          Il est utilisé uniquement pour payer les frais de réservation IvoGo.
        </p>
        <p>Le prix du trajet est toujours payé directement au conducteur.</p>
        <p>Si vous annulez vous-même, aucun crédit n&apos;est accordé.</p>
        <p>
          Si le conducteur annule, le crédit est accordé seulement après
          vérification que le trajet n&apos;a pas eu lieu.
        </p>
      </div>
    </section>
  );
}
