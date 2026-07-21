import { MessageCircle } from "lucide-react";

export function ChatAvailabilityCard() {
  return (
    <section className="rounded-lg border border-green-100 bg-green-50 p-4">
      <div className="flex gap-3">
        <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-ivogo-green text-white">
          <MessageCircle className="size-5" aria-hidden="true" />
        </div>
        <div className="space-y-2 text-sm leading-5 text-slate-700">
          <p className="font-semibold text-ivogo-black">
            Le chat de groupe reste ouvert pendant 24 heures après la fin du
            trajet.
          </p>
          <p>
            Après 24 heures, les anciens messages restent lisibles, mais aucun
            nouveau message ne peut être envoyé.
          </p>
        </div>
      </div>
    </section>
  );
}
