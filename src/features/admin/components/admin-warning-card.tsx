import { ShieldAlert } from "lucide-react";
import type { ReactNode } from "react";

export function AdminWarningCard({ title = "Règle de sécurité", children }: { title?: string; children: ReactNode }) {
  return (
    <section className="rounded-lg border border-orange-200 bg-orange-50 p-4">
      <div className="flex gap-3">
        <ShieldAlert className="mt-0.5 size-5 shrink-0 text-ivogo-orange" aria-hidden="true" />
        <div>
          <p className="font-semibold text-ivogo-black">{title}</p>
          <div className="mt-1 text-sm leading-6 text-slate-600">{children}</div>
        </div>
      </div>
    </section>
  );
}
