import type { LucideIcon } from "lucide-react";

type PrivacyRuleCardProps = {
  title: string;
  description: string;
  Icon: LucideIcon;
};

export function PrivacyRuleCard({
  title,
  description,
  Icon,
}: PrivacyRuleCardProps) {
  return (
    <section className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
      <div className="flex gap-3">
        <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-green-50 text-ivogo-green">
          <Icon className="size-5" aria-hidden="true" />
        </div>
        <div>
          <p className="font-semibold text-ivogo-black">{title}</p>
          <p className="mt-1 text-sm leading-5 text-slate-500">
            {description}
          </p>
        </div>
      </div>
    </section>
  );
}
