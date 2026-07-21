import Link from "next/link";
import { Car, UserRound } from "lucide-react";

import { buttonVariants } from "@/components/ui/button";
import type { DriverProfile } from "@/features/drivers/types";
import type { UserRole } from "@/features/users/types";
import { getDriverStatusLabel } from "@/features/users/lib/user-display";
import { cn } from "@/lib/utils";

type RoleStatusCardProps = {
  roles: UserRole[];
  driverProfile: DriverProfile;
};

export function RoleStatusCard({ roles, driverProfile }: RoleStatusCardProps) {
  const isDriver =
    roles.includes("DRIVER") || driverProfile.status !== "NOT_STARTED";

  return (
    <section className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
      <div className="flex gap-3">
        <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-orange-50 text-ivogo-orange">
          {isDriver ? (
            <Car className="size-5" aria-hidden="true" />
          ) : (
            <UserRound className="size-5" aria-hidden="true" />
          )}
        </div>
        <div className="min-w-0 flex-1">
          <p className="font-semibold text-ivogo-black">
            {isDriver ? "Compte conducteur" : "Compte voyageur"}
          </p>
          <p className="mt-1 text-sm leading-5 text-slate-500">
            {isDriver
              ? `Statut conducteur : ${getDriverStatusLabel(driverProfile.status)}.`
              : "Vous utilisez IvoGo comme voyageur."}
          </p>
        </div>
      </div>

      <Link
        href={isDriver ? "/driver/dashboard" : "/driver/become"}
        className={cn(
          buttonVariants({ size: "lg" }),
          "mt-4 h-11 w-full rounded-lg bg-ivogo-orange text-base font-semibold text-ivogo-black hover:bg-orange-400"
        )}
      >
        {isDriver ? "Tableau de bord conducteur" : "Devenir conducteur"}
      </Link>
    </section>
  );
}
