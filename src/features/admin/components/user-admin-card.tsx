import { ArrowRight, Eye, Phone, Star, UserRound } from "lucide-react";
import Link from "next/link";

import { buttonVariants } from "@/components/ui/button";
import { AdminStatusBadge } from "@/features/admin/components/admin-status-badge";
import { TargetNotificationDialog } from "@/features/admin/components/target-notification-dialog";
import type { AdminUserRecord } from "@/features/admin/types";
import { cn } from "@/lib/utils";

export function UserAdminCard({ user }: { user: AdminUserRecord }) {
  return (
    <article className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
      <Link
        href={`/admin/users/${user.id}`}
        className="flex items-start gap-3 transition hover:opacity-80"
      >
        <span className="flex size-11 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-slate-500">
          <UserRound className="size-5" aria-hidden="true" />
        </span>
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-start justify-between gap-2">
            <div>
              <p className="font-semibold text-ivogo-black">{user.name}</p>
              <p className="mt-1 flex items-center gap-1.5 text-xs text-slate-500">
                <Phone className="size-3.5" aria-hidden="true" />
                {user.phone}
              </p>
            </div>
            <AdminStatusBadge status={user.status} />
          </div>
          <div className="mt-3 flex flex-wrap gap-3 text-xs text-slate-500">
            <span>{user.roles.join(" · ")}</span>
            <span className="flex items-center gap-1">
              <Star
                className="size-3.5 fill-ivogo-orange text-ivogo-orange"
                aria-hidden="true"
              />
              {user.rating}
            </span>
            <span>{user.completedTrips} trajets</span>
            <span>
              {user.reportCount} signalement{user.reportCount > 1 ? "s" : ""}
            </span>
          </div>
        </div>
        <ArrowRight
          className="mt-1 size-4 shrink-0 text-slate-400"
          aria-hidden="true"
        />
      </Link>
      <div className="mt-4 flex flex-wrap justify-end gap-2 border-t border-slate-100 pt-4">
        <TargetNotificationDialog
          recipientId={user.id}
          recipientName={user.name}
          recipientType="USER"
        />
        <Link
          href={`/admin/users/${user.id}`}
          className={cn(buttonVariants({ variant: "outline", size: "sm" }))}
        >
          <Eye className="size-4" aria-hidden="true" />
          Voir le profil
        </Link>
      </div>
    </article>
  );
}
