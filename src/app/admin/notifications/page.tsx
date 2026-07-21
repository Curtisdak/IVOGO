"use client";

import { BellRing } from "lucide-react";
import { useEffect, useMemo, useState } from "react";

import { AdminEmptyState } from "@/features/admin/components/admin-empty-state";
import { AdminNotificationCard } from "@/features/admin/components/admin-notification-card";
import { AdminSearchFilter } from "@/features/admin/components/admin-search-filter";
import { AdminSectionHeader } from "@/features/admin/components/admin-section-header";
import { AdminShell } from "@/features/admin/components/admin-shell";
import { AdminWarningCard } from "@/features/admin/components/admin-warning-card";
import { NotificationComposer } from "@/features/admin/components/notification-composer";
import { matchesAdminSearch } from "@/features/admin/lib/admin-search";
import {
  readAdminNotifications,
  readAdminUsers,
} from "@/features/admin/lib/admin-storage";
import type {
  AdminNotification,
  AdminNotificationAudience,
  AdminNotificationPriority,
  AdminUserRecord,
} from "@/features/admin/types";

export default function AdminNotificationsPage() {
  const [users, setUsers] = useState<AdminUserRecord[]>([]);
  const [notifications, setNotifications] = useState<AdminNotification[]>([]);
  const [search, setSearch] = useState("");
  const [audience, setAudience] = useState<AdminNotificationAudience | "ALL_FILTER">("ALL_FILTER");
  const [priority, setPriority] = useState<AdminNotificationPriority | "ALL">("ALL");
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const timeoutId = window.setTimeout(() => {
      setUsers(readAdminUsers());
      setNotifications(readAdminNotifications());
      setReady(true);
    }, 0);
    return () => window.clearTimeout(timeoutId);
  }, []);

  const filtered = useMemo(() => {
    return notifications.filter((notification) => {
      const matchesAudience = audience === "ALL_FILTER" || notification.audience === audience;
      const matchesPriority = priority === "ALL" || notification.priority === priority;
      const matchesSearch = matchesAdminSearch(search, [notification.title, notification.message, notification.recipientName, notification.adminName]);
      return matchesAudience && matchesPriority && matchesSearch;
    });
  }, [audience, notifications, priority, search]);

  return (
    <AdminShell>
      <div className="space-y-6">
        <AdminSectionHeader title="Notifications" description="Envoyez un message personnalisé à un utilisateur, aux voyageurs, aux conducteurs ou à toute la communauté." />
        <AdminWarningCard title="Diffusion de démonstration">Les notifications in-app sont stockées localement. Push et SMS sont uniquement simulés jusqu’à la connexion d’un service serveur.</AdminWarningCard>
        <div className="grid gap-6 2xl:grid-cols-[minmax(420px,0.85fr)_1.15fr]">
          <NotificationComposer users={users} onSent={() => setNotifications(readAdminNotifications())} />
          <section className="space-y-4">
            <div><h2 className="text-lg font-semibold text-ivogo-black">Historique des envois</h2><p className="mt-1 text-sm text-slate-500">{notifications.length} notification{notifications.length > 1 ? "s" : ""} enregistrée{notifications.length > 1 ? "s" : ""}</p></div>
            <AdminSearchFilter search={search} onSearchChange={setSearch} placeholder="Rechercher un titre, message ou destinataire" filters={[
              { label: "Audience", value: audience, onChange: (value) => setAudience(value as AdminNotificationAudience | "ALL_FILTER"), options: [{ value: "ALL_FILTER", label: "Toutes les audiences" }, { value: "ALL", label: "Tout le monde" }, { value: "TRAVELERS", label: "Voyageurs" }, { value: "DRIVERS", label: "Conducteurs" }, { value: "USER", label: "Utilisateur précis" }] },
              { label: "Priorité", value: priority, onChange: (value) => setPriority(value as AdminNotificationPriority | "ALL"), options: [{ value: "ALL", label: "Toutes les priorités" }, { value: "URGENT", label: "Urgentes" }, { value: "IMPORTANT", label: "Importantes" }, { value: "NORMAL", label: "Normales" }] },
            ]} />
            {!ready ? <p className="text-sm text-slate-500">Chargement des notifications...</p> : filtered.length === 0 ? <AdminEmptyState title="Aucune notification" description="Aucun envoi ne correspond à ces critères." Icon={BellRing} /> : <div className="grid gap-3">{filtered.map((notification) => <AdminNotificationCard key={notification.id} notification={notification} />)}</div>}
          </section>
        </div>
      </div>
    </AdminShell>
  );
}
