import { Ban, Check, Luggage, Music, Cigarette } from "lucide-react";

import { cn } from "@/lib/utils";

type TripRulesProps = {
  rules: {
    allowLuggage: boolean;
    allowSmoking: boolean;
    allowMusic: boolean;
  };
};

export function TripRules({ rules }: TripRulesProps) {
  const items = [
    {
      label: "Bagages",
      allowed: rules.allowLuggage,
      Icon: Luggage,
      allowedText: "Autorisés",
      blockedText: "Limités",
    },
    {
      label: "Cigarette",
      allowed: rules.allowSmoking,
      Icon: Cigarette,
      allowedText: "Autorisée",
      blockedText: "Non autorisée",
    },
    {
      label: "Musique",
      allowed: rules.allowMusic,
      Icon: Music,
      allowedText: "Acceptée",
      blockedText: "Calme préféré",
    },
  ];

  return (
    <div className="grid gap-2">
      {items.map(({ label, allowed, Icon, allowedText, blockedText }) => (
        <div
          key={label}
          className="flex items-center justify-between rounded-lg border border-slate-200 bg-white p-3"
        >
          <div className="flex items-center gap-3">
            <div className="flex size-9 items-center justify-center rounded-lg bg-slate-100 text-slate-600">
              <Icon className="size-5" aria-hidden="true" />
            </div>
            <span className="text-sm font-medium text-ivogo-black">{label}</span>
          </div>
          <span
            className={cn(
              "inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-xs font-semibold",
              allowed
                ? "bg-green-50 text-ivogo-green"
                : "bg-slate-100 text-slate-500"
            )}
          >
            {allowed ? (
              <Check className="size-3.5" aria-hidden="true" />
            ) : (
              <Ban className="size-3.5" aria-hidden="true" />
            )}
            {allowed ? allowedText : blockedText}
          </span>
        </div>
      ))}
    </div>
  );
}
