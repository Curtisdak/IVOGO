"use client";

import { BadgeCheck } from "lucide-react";
import { useEffect, useMemo, useState } from "react";

import { AdminEmptyState } from "@/features/admin/components/admin-empty-state";
import { AdminSearchFilter } from "@/features/admin/components/admin-search-filter";
import { AdminSectionHeader } from "@/features/admin/components/admin-section-header";
import { AdminShell } from "@/features/admin/components/admin-shell";
import { AdminTable } from "@/features/admin/components/admin-table";
import { AdminWarningCard } from "@/features/admin/components/admin-warning-card";
import { DriverVerificationRow } from "@/features/admin/components/driver-verification-row";
import { TargetNotificationDialog } from "@/features/admin/components/target-notification-dialog";
import { matchesAdminSearch } from "@/features/admin/lib/admin-search";
import { readAdminDrivers } from "@/features/admin/lib/admin-storage";
import type { AdminDriverRecord } from "@/features/admin/types";
import type { DriverStatus } from "@/features/drivers/types";

export default function AdminDriversPage() {
  const [drivers, setDrivers] = useState<AdminDriverRecord[]>([]);
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState<DriverStatus | "ALL">("ALL");
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const timeoutId = window.setTimeout(() => {
      setDrivers(readAdminDrivers());
      setReady(true);
    }, 0);
    return () => window.clearTimeout(timeoutId);
  }, []);

  const filteredDrivers = useMemo(
    () =>
      drivers.filter(
        (driver) =>
          (status === "ALL" || driver.status === status) &&
          matchesAdminSearch(search, [
            driver.firstName,
            driver.lastName,
            driver.phone,
            driver.email,
            driver.vehicle.brand,
            driver.vehicle.model,
            driver.vehicle.plateNumber,
          ])
      ),
    [drivers, search, status]
  );

  return (
    <AdminShell>
      <div className="space-y-6">
        <AdminSectionHeader title="Vérification des conducteurs" description="Examinez les profils, permis et véhicules avant d’accorder le badge conducteur vérifié." action={<TargetNotificationDialog recipientName="tous les conducteurs" recipientType="DRIVER" audience="DRIVERS" triggerLabel="Notifier tous" />} />
        <AdminWarningCard title="Confiance et sécurité">La vérification conducteur protège les voyageurs et renforce la confiance. Chaque décision doit conserver une justification.</AdminWarningCard>
        <AdminSearchFilter
          search={search}
          onSearchChange={setSearch}
          placeholder="Nom, téléphone, véhicule ou plaque"
          filters={[{
            label: "Statut",
            value: status,
            onChange: (value) => setStatus(value as DriverStatus | "ALL"),
            options: [
              { value: "ALL", label: "Tous les statuts" },
              { value: "PENDING_REVIEW", label: "À examiner" },
              { value: "VERIFIED", label: "Vérifiés" },
              { value: "REJECTED", label: "Rejetés" },
              { value: "IN_PROGRESS", label: "En cours" },
            ],
          }]}
        />
        {!ready ? <p className="text-sm text-slate-500">Chargement des demandes...</p> : filteredDrivers.length === 0 ? (
          <AdminEmptyState title="Aucun conducteur" description="Aucun dossier ne correspond à ces critères." Icon={BadgeCheck} />
        ) : (
          <AdminTable headers={["Conducteur", "Véhicule", "Plaque", "Statut", "Soumis le", "Action"]}>
            {filteredDrivers.map((driver) => <DriverVerificationRow key={driver.id} driver={driver} />)}
          </AdminTable>
        )}
      </div>
    </AdminShell>
  );
}
