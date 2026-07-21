import { ShieldAlert, X } from "lucide-react";

type ContactBlockWarningProps = {
  onDismiss?: () => void;
};

export function ContactBlockWarning({ onDismiss }: ContactBlockWarningProps) {
  return (
    <section className="rounded-lg border border-orange-100 bg-orange-50 p-3">
      <div className="flex gap-3">
        <ShieldAlert className="size-5 shrink-0 text-ivogo-orange" />
        <div className="min-w-0 flex-1 text-sm leading-5 text-slate-700">
          <p className="font-semibold text-ivogo-black">Message bloqué</p>
          <p className="mt-0.5">
            Pour votre sécurité, les numéros, emails et liens WhatsApp ne sont
            pas autorisés dans le chat IvoGo.
          </p>
        </div>
        {onDismiss ? (
          <button
            type="button"
            onClick={onDismiss}
            aria-label="Fermer l’alerte"
            className="flex size-8 shrink-0 items-center justify-center rounded-full text-slate-500 hover:bg-orange-100"
          >
            <X className="size-4" aria-hidden="true" />
          </button>
        ) : null}
      </div>
    </section>
  );
}
