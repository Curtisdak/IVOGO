import { Eye } from "lucide-react";
import Link from "next/link";

import { buttonVariants } from "@/components/ui/button";
import { AdminStatusBadge } from "@/features/admin/components/admin-status-badge";
import { TargetNotificationDialog } from "@/features/admin/components/target-notification-dialog";
import type { AdminDriverRecord } from "@/features/admin/types";
import { cn } from "@/lib/utils";

export function DriverVerificationRow({ driver }: { driver: AdminDriverRecord }) {
  return (
    <tr>
      <td className="px-4 py-3">
        <p className="font-semibold text-ivogo-black">{driver.firstName} {driver.lastName}</p>
        <p className="mt-1 text-xs text-slate-500">{driver.phone}</p>
      </td>
      <td className="px-4 py-3 text-slate-600">{driver.vehicle.brand} {driver.vehicle.model}</td>
      <td className="px-4 py-3 font-medium text-slate-700">{driver.vehicle.plateNumber}</td>
      <td className="px-4 py-3"><AdminStatusBadge status={driver.status} /></td>
      <td className="px-4 py-3 text-slate-500">{driver.submittedAt ? formatDate(driver.submittedAt) : "Non soumis"}</td>
      <td className="px-4 py-3 text-right">
        <div className="flex justify-end gap-2">
          <TargetNotificationDialog
            recipientId={driver.id}
            recipientName={`${driver.firstName} ${driver.lastName}`.trim()}
            recipientType="DRIVER"
          />
          <Link href={`/admin/drivers/${driver.id}`} className={cn(buttonVariants({ variant: "outline", size: "sm" }))}>
            <Eye className="size-4" aria-hidden="true" />
            Examiner
          </Link>
        </div>
      </td>
    </tr>
  );
}

function formatDate(value: string) {
  return new Intl.DateTimeFormat("fr-CI", { dateStyle: "medium" }).format(new Date(value));
}
