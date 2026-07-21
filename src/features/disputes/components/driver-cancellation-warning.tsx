import { AlertTriangle, QrCode } from "lucide-react";

export function DriverCancellationWarning({ blocked }: { blocked: boolean }) {
  return (
    <section className="space-y-3 rounded-lg border border-orange-200 bg-orange-50 p-4">
      <div className="flex gap-3">
        <AlertTriangle className="mt-0.5 size-5 shrink-0 text-ivogo-orange" aria-hidden="true" />
        <div>
          <p className="font-semibold text-ivogo-black">
            L&apos;annulation d&apos;un trajet peut pénaliser votre profil conducteur.
          </p>
          <p className="mt-1 text-sm leading-5 text-slate-600">
            Les voyageurs devront confirmer que le trajet n&apos;a pas eu lieu. Aucun
            Crédit IvoGo n&apos;est accordé automatiquement.
          </p>
        </div>
      </div>
      <div className="flex gap-3 border-t border-orange-200 pt-3">
        <QrCode className="mt-0.5 size-5 shrink-0 text-ivogo-green" aria-hidden="true" />
        <p className="text-sm leading-5 text-slate-700">
          Après le premier scan QR, le trajet est considéré comme commencé.
          {blocked
            ? " Une réservation embarquée a été détectée : l'annulation est bloquée."
            : " Vous ne pourrez alors plus annuler pour déclencher un Crédit IvoGo."}
        </p>
      </div>
    </section>
  );
}
