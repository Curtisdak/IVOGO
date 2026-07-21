import { CheckCircle2, Clock3 } from "lucide-react";

export function AdminTimeline({ events }: { events: Array<{ label: string; date?: string; complete?: boolean }> }) {
  return (
    <section className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
      <h2 className="font-semibold text-ivogo-black">Historique du dossier</h2>
      <div className="mt-4 space-y-3">
        {events.map((event) => (
          <div key={`${event.label}-${event.date ?? "pending"}`} className="flex items-start gap-3">
            {event.complete ? (
              <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-ivogo-green" aria-hidden="true" />
            ) : (
              <Clock3 className="mt-0.5 size-5 shrink-0 text-slate-400" aria-hidden="true" />
            )}
            <div>
              <p className="text-sm font-semibold text-ivogo-black">{event.label}</p>
              {event.date ? <p className="mt-1 text-xs text-slate-500">{formatDate(event.date)}</p> : null}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function formatDate(value: string) {
  return new Intl.DateTimeFormat("fr-CI", { dateStyle: "medium", timeStyle: "short" }).format(new Date(value));
}
