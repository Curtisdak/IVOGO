import { BellRing, Smartphone, MessageSquareText } from "lucide-react";

import { AdminStatusBadge } from "@/features/admin/components/admin-status-badge";
import type { AdminNotification } from "@/features/admin/types";

export function AdminNotificationCard({ notification }: { notification: AdminNotification }) {
  return (
    <article className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="flex items-start gap-3">
          <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-orange-50 text-ivogo-orange"><BellRing className="size-5" aria-hidden="true" /></span>
          <div><h3 className="font-semibold text-ivogo-black">{notification.title}</h3><p className="mt-1 text-xs text-slate-500">{formatAudience(notification)} · {formatDate(notification.createdAt)}</p></div>
        </div>
        <AdminStatusBadge status={notification.priority} />
      </div>
      <p className="mt-3 text-sm leading-6 text-slate-600">{notification.message}</p>
      <div className="mt-4 flex flex-wrap items-center gap-3 border-t border-slate-100 pt-3 text-xs text-slate-500">
        {notification.channels.map((channel) => <span key={channel} className="flex items-center gap-1">{channel === "SMS" ? <MessageSquareText className="size-3.5" aria-hidden="true" /> : <Smartphone className="size-3.5" aria-hidden="true" />}{channel.replace("_", " ")}</span>)}
        <span className="ml-auto">Lu par {notification.readByUserIds.length} utilisateur{notification.readByUserIds.length > 1 ? "s" : ""}</span>
      </div>
    </article>
  );
}

function formatAudience(notification: AdminNotification) {
  if (notification.audience === "USER") return notification.recipientName ?? "Utilisateur ciblé";
  const labels = { ALL: "Tout le monde", TRAVELERS: "Voyageurs", DRIVERS: "Conducteurs" };
  return labels[notification.audience];
}
function formatDate(value: string) { return new Intl.DateTimeFormat("fr-CI", { dateStyle: "medium", timeStyle: "short" }).format(new Date(value)); }
