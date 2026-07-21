"use client";

import { BellRing, Send } from "lucide-react";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { sendAdminNotification } from "@/features/admin/lib/admin-actions";
import type {
  AdminNotification,
  AdminNotificationAudience,
  AdminNotificationChannel,
  AdminNotificationPriority,
  AdminUserRecord,
} from "@/features/admin/types";

export function NotificationComposer({ users, onSent }: { users: AdminUserRecord[]; onSent: (notification: AdminNotification) => void }) {
  const [title, setTitle] = useState("");
  const [message, setMessage] = useState("");
  const [audience, setAudience] = useState<AdminNotificationAudience>("ALL");
  const [recipientId, setRecipientId] = useState("");
  const [priority, setPriority] = useState<AdminNotificationPriority>("NORMAL");
  const [channels, setChannels] = useState<AdminNotificationChannel[]>(["IN_APP"]);
  const [error, setError] = useState<string | null>(null);

  function toggleChannel(channel: AdminNotificationChannel) {
    setChannels((current) => current.includes(channel) ? current.filter((item) => item !== channel) : [...current, channel]);
  }

  function send() {
    if (title.trim().length < 3) { setError("Le titre doit contenir au moins 3 caractères."); return; }
    if (message.trim().length < 10) { setError("Le message doit contenir au moins 10 caractères."); return; }
    if (audience === "USER" && !recipientId) { setError("Choisissez un destinataire."); return; }
    if (channels.length === 0) { setError("Choisissez au moins un canal."); return; }
    const recipient = users.find((user) => user.id === recipientId);
    const notification = sendAdminNotification({
      title: title.trim(), message: message.trim(), audience,
      recipientUserId: audience === "USER" ? recipientId : undefined,
      recipientName: audience === "USER" ? recipient?.name : undefined,
      priority, channels,
    });
    onSent(notification);
    setTitle(""); setMessage(""); setError(null);
  }

  return (
    <section className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex items-center gap-3"><span className="flex size-10 items-center justify-center rounded-lg bg-ivogo-black text-white"><BellRing className="size-5" aria-hidden="true" /></span><div><h2 className="font-semibold text-ivogo-black">Nouvelle notification</h2><p className="mt-1 text-sm text-slate-500">Rédigez un message personnalisé pour la bonne audience.</p></div></div>
      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        <div className="space-y-2 sm:col-span-2"><Label htmlFor="notificationTitle">Titre</Label><Input id="notificationTitle" value={title} onChange={(event) => setTitle(event.target.value)} maxLength={100} placeholder="Ex. Changement du point de départ" /></div>
        <div className="space-y-2"><Label htmlFor="notificationAudience">Audience</Label><select id="notificationAudience" value={audience} onChange={(event) => setAudience(event.target.value as AdminNotificationAudience)} className="h-12 w-full rounded-lg border border-slate-200 bg-white px-3 text-sm"><option value="ALL">Tout le monde</option><option value="TRAVELERS">Tous les voyageurs</option><option value="DRIVERS">Tous les conducteurs</option><option value="USER">Un utilisateur précis</option></select></div>
        <div className="space-y-2"><Label htmlFor="notificationPriority">Priorité</Label><select id="notificationPriority" value={priority} onChange={(event) => setPriority(event.target.value as AdminNotificationPriority)} className="h-12 w-full rounded-lg border border-slate-200 bg-white px-3 text-sm"><option value="NORMAL">Normale</option><option value="IMPORTANT">Importante</option><option value="URGENT">Urgente</option></select></div>
        {audience === "USER" ? <div className="space-y-2 sm:col-span-2"><Label htmlFor="notificationRecipient">Destinataire</Label><select id="notificationRecipient" value={recipientId} onChange={(event) => setRecipientId(event.target.value)} className="h-12 w-full rounded-lg border border-slate-200 bg-white px-3 text-sm"><option value="">Choisir un utilisateur</option>{users.map((user) => <option key={user.id} value={user.id}>{user.name} · {user.roles.join("/")}</option>)}</select></div> : null}
        <div className="space-y-2 sm:col-span-2"><Label htmlFor="notificationMessage">Message</Label><Textarea id="notificationMessage" value={message} onChange={(event) => setMessage(event.target.value)} maxLength={600} className="min-h-32" placeholder="Écrivez le message qui sera affiché dans l’application." /><p className="text-right text-xs text-slate-500">{message.length}/600</p></div>
      </div>
      <fieldset className="mt-4"><legend className="text-sm font-semibold text-slate-700">Canaux</legend><div className="mt-2 flex flex-wrap gap-3">{(["IN_APP", "PUSH", "SMS"] as AdminNotificationChannel[]).map((channel) => <label key={channel} className="flex items-center gap-2 rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-600"><input type="checkbox" checked={channels.includes(channel)} onChange={() => toggleChannel(channel)} className="accent-green-600" />{channel.replace("_", " ")}{channel !== "IN_APP" ? <span className="text-xs text-slate-400">(mock)</span> : null}</label>)}</div></fieldset>
      {error ? <p className="mt-4 text-sm font-medium text-red-600">{error}</p> : null}
      <div className="mt-5 rounded-lg bg-slate-50 p-4"><p className="text-xs font-semibold uppercase text-slate-400">Aperçu</p><p className="mt-2 font-semibold text-ivogo-black">{title || "Titre de la notification"}</p><p className="mt-1 text-sm leading-6 text-slate-500">{message || "Votre message apparaîtra ici."}</p></div>
      <Button type="button" size="lg" onClick={send} className="mt-5 w-full bg-ivogo-green text-white hover:bg-green-700"><Send className="size-5" aria-hidden="true" />Envoyer la notification</Button>
    </section>
  );
}
