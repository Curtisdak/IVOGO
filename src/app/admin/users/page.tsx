"use client";

import { Users } from "lucide-react";
import { useEffect, useMemo, useState } from "react";

import { AdminEmptyState } from "@/features/admin/components/admin-empty-state";
import { AdminSearchFilter } from "@/features/admin/components/admin-search-filter";
import { AdminSectionHeader } from "@/features/admin/components/admin-section-header";
import { AdminShell } from "@/features/admin/components/admin-shell";
import { TargetNotificationDialog } from "@/features/admin/components/target-notification-dialog";
import { UserAdminCard } from "@/features/admin/components/user-admin-card";
import { matchesAdminSearch } from "@/features/admin/lib/admin-search";
import { readAdminUsers } from "@/features/admin/lib/admin-storage";
import type { AdminUserRecord, AdminUserStatus } from "@/features/admin/types";
import type { UserRole } from "@/features/users/types";

export default function AdminUsersPage() {
  const [users, setUsers] = useState<AdminUserRecord[]>([]);
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState<AdminUserStatus | "ALL">("ALL");
  const [role, setRole] = useState<UserRole | "ALL">("ALL");
  const [ready, setReady] = useState(false);
  useEffect(() => { const timeoutId = window.setTimeout(() => { setUsers(readAdminUsers()); setReady(true); }, 0); return () => window.clearTimeout(timeoutId); }, []);
  const filteredUsers = useMemo(() => users.filter((user) =>
    (status === "ALL" || user.status === status) &&
    (role === "ALL" || user.roles.includes(role)) &&
    matchesAdminSearch(search, [user.id, user.name, user.phone, user.email, ...user.trustNotes])
  ), [role, search, status, users]);
  return (
    <AdminShell><div className="space-y-6"><AdminSectionHeader title="Utilisateurs" description="Consultez les rôles, l’activité, les signalements et le statut de confiance des comptes." action={<TargetNotificationDialog recipientName="tous les utilisateurs" recipientType="USER" audience="ALL" triggerLabel="Notifier tous" />} /><AdminSearchFilter search={search} onSearchChange={setSearch} placeholder="Nom, téléphone, e-mail ou identifiant" filters={[
      { label: "Statut", value: status, onChange: (value) => setStatus(value as AdminUserStatus | "ALL"), options: [{ value: "ALL", label: "Tous les statuts" }, { value: "ACTIVE", label: "Actifs" }, { value: "WATCHLIST", label: "Sous surveillance" }, { value: "SUSPENDED", label: "Suspendus" }] },
      { label: "Rôle", value: role, onChange: (value) => setRole(value as UserRole | "ALL"), options: [{ value: "ALL", label: "Tous les rôles" }, { value: "TRAVELER", label: "Voyageurs" }, { value: "DRIVER", label: "Conducteurs" }] },
    ]} />{!ready ? <p className="text-sm text-slate-500">Chargement des utilisateurs...</p> : filteredUsers.length === 0 ? <AdminEmptyState title="Aucun utilisateur" description="Aucun compte ne correspond à ces critères." Icon={Users} /> : <div className="grid gap-3 xl:grid-cols-2">{filteredUsers.map((user) => <UserAdminCard key={user.id} user={user} />)}</div>}</div></AdminShell>
  );
}
