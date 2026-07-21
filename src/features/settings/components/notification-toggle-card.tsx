import type { LucideIcon } from "lucide-react";

import { Switch } from "@/components/ui/switch";

type NotificationToggleCardProps = {
  title: string;
  description: string;
  checked: boolean;
  Icon: LucideIcon;
  onCheckedChange: (checked: boolean) => void;
};

export function NotificationToggleCard({
  title,
  description,
  checked,
  Icon,
  onCheckedChange,
}: NotificationToggleCardProps) {
  return (
    <section className="flex items-center gap-3 rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
      <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-orange-50 text-ivogo-orange">
        <Icon className="size-5" aria-hidden="true" />
      </div>
      <div className="min-w-0 flex-1">
        <p className="font-semibold text-ivogo-black">{title}</p>
        <p className="mt-1 text-sm leading-5 text-slate-500">{description}</p>
      </div>
      <Switch checked={checked} onCheckedChange={onCheckedChange} />
    </section>
  );
}
