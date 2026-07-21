"use client";

import { BellRing, CheckCircle2, Send } from "lucide-react";
import { useId, useState } from "react";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { sendAdminNotification } from "@/features/admin/lib/admin-actions";
import type {
  AdminNotificationAudience,
  AdminNotificationChannel,
  AdminNotificationPriority,
} from "@/features/admin/types";
import { cn } from "@/lib/utils";

type RecipientType = "USER" | "DRIVER";
type MessageTemplate = {
  label: string;
  title: string;
  message: string;
  priority: AdminNotificationPriority;
};

const userTemplates: MessageTemplate[] = [
  {
    label: "Rappel de réservation",
    title: "Rappel concernant votre réservation",
    message:
      "Consultez les détails de votre réservation et présentez votre QR Code au conducteur lors de l’embarquement.",
    priority: "NORMAL",
  },
  {
    label: "Compte à vérifier",
    title: "Vérification de votre compte IvoGo",
    message:
      "Une information de votre compte nécessite votre attention. Merci de vérifier votre profil dans l’application.",
    priority: "IMPORTANT",
  },
  {
    label: "Règles de sécurité",
    title: "Rappel des règles de sécurité",
    message:
      "Pour votre sécurité, gardez vos échanges dans IvoGo et ne partagez pas vos coordonnées personnelles.",
    priority: "IMPORTANT",
  },
];

const driverTemplates: MessageTemplate[] = [
  {
    label: "Dossier incomplet",
    title: "Votre dossier conducteur est incomplet",
    message:
      "Merci de compléter les informations ou documents manquants dans votre espace conducteur afin de poursuivre la vérification.",
    priority: "IMPORTANT",
  },
  {
    label: "Vérification en cours",
    title: "Mise à jour de votre vérification",
    message:
      "Votre dossier conducteur est en cours d’examen. Vous recevrez une nouvelle notification après la décision de l’équipe IvoGo.",
    priority: "NORMAL",
  },
  {
    label: "Rappel avant départ",
    title: "Rappel avant votre prochain départ",
    message:
      "Vérifiez la liste des passagers et scannez chaque QR Code au point de départ avant de commencer le trajet.",
    priority: "IMPORTANT",
  },
];

export function TargetNotificationDialog({
  recipientId,
  recipientName,
  recipientType,
  audience = "USER",
  triggerLabel = "Notifier",
}: {
  recipientId?: string;
  recipientName: string;
  recipientType: RecipientType;
  audience?: AdminNotificationAudience;
  triggerLabel?: string;
}) {
  const id = useId();
  const [open, setOpen] = useState(false);
  const [title, setTitle] = useState("");
  const [message, setMessage] = useState("");
  const [priority, setPriority] =
    useState<AdminNotificationPriority>("NORMAL");
  const [channels, setChannels] = useState<AdminNotificationChannel[]>([
    "IN_APP",
  ]);
  const [error, setError] = useState<string | null>(null);
  const [sent, setSent] = useState(false);
  const templates = recipientType === "DRIVER" ? driverTemplates : userTemplates;

  function handleOpenChange(nextOpen: boolean) {
    setOpen(nextOpen);
    if (nextOpen) {
      setSent(false);
      setError(null);
    }
  }

  function applyTemplate(template: MessageTemplate) {
    setTitle(template.title);
    setMessage(template.message);
    setPriority(template.priority);
    setError(null);
  }

  function toggleChannel(channel: AdminNotificationChannel) {
    setChannels((current) =>
      current.includes(channel)
        ? current.filter((item) => item !== channel)
        : [...current, channel]
    );
  }

  function send() {
    if (title.trim().length < 3) {
      setError("Le titre doit contenir au moins 3 caractères.");
      return;
    }
    if (message.trim().length < 10) {
      setError("Le message doit contenir au moins 10 caractères.");
      return;
    }
    if (channels.length === 0) {
      setError("Choisissez au moins un canal.");
      return;
    }

    sendAdminNotification({
      title: title.trim(),
      message: message.trim(),
      audience,
      recipientUserId: audience === "USER" ? recipientId : undefined,
      recipientName: audience === "USER" ? recipientName : undefined,
      priority,
      channels,
    });
    setSent(true);
    setError(null);
  }

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogTrigger
        render={
          <Button type="button" variant="outline" size="sm">
            <BellRing className="size-4" aria-hidden="true" />
            {triggerLabel}
          </Button>
        }
      />
      <DialogContent>
        {sent ? (
          <div className="py-5 text-center">
            <span className="mx-auto flex size-12 items-center justify-center rounded-full bg-green-50 text-ivogo-green">
              <CheckCircle2 className="size-7" aria-hidden="true" />
            </span>
            <DialogTitle className="mt-4">Notification envoyée</DialogTitle>
            <DialogDescription className="mx-auto mt-2 max-w-sm">
              Le message destiné à {recipientName} a été ajouté à l’historique
              des notifications.
            </DialogDescription>
            <DialogClose
              render={
                <Button type="button" className="mt-5 bg-ivogo-green text-white">
                  Fermer
                </Button>
              }
            />
          </div>
        ) : (
          <>
            <DialogHeader>
              <DialogTitle>Envoyer une notification</DialogTitle>
              <DialogDescription>
                {audience === "USER" ? "Message individuel" : "Message groupé"} pour <strong>{recipientName}</strong> · {recipientType === "DRIVER" ? "Conducteur" : "Utilisateur"}
              </DialogDescription>
            </DialogHeader>

            <div className="space-y-4">
              <div>
                <p className="text-sm font-semibold text-slate-700">
                  Suggestions
                </p>
                <div className="mt-2 grid gap-2 sm:grid-cols-3">
                  {templates.map((template) => (
                    <button
                      key={template.label}
                      type="button"
                      onClick={() => applyTemplate(template)}
                      className={cn(
                        "min-h-12 rounded-lg border px-3 py-2 text-left text-xs font-semibold transition",
                        title === template.title
                          ? "border-ivogo-green bg-green-50 text-ivogo-green"
                          : "border-slate-200 bg-white text-slate-600 hover:border-slate-300"
                      )}
                    >
                      {template.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor={`${id}-title`}>Titre</Label>
                <Input
                  id={`${id}-title`}
                  value={title}
                  onChange={(event) => setTitle(event.target.value)}
                  maxLength={100}
                  placeholder="Titre de la notification"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor={`${id}-message`}>Message</Label>
                <Textarea
                  id={`${id}-message`}
                  value={message}
                  onChange={(event) => setMessage(event.target.value)}
                  maxLength={600}
                  className="min-h-32"
                  placeholder="Écrivez un message personnalisé."
                />
                <p className="text-right text-xs text-slate-400">
                  {message.length}/600
                </p>
              </div>

              <div className="space-y-2">
                <Label htmlFor={`${id}-priority`}>Priorité</Label>
                <select
                  id={`${id}-priority`}
                  value={priority}
                  onChange={(event) =>
                    setPriority(
                      event.target.value as AdminNotificationPriority
                    )
                  }
                  className="h-12 w-full rounded-lg border border-slate-200 bg-white px-3 text-sm outline-none focus:border-ivogo-green focus:ring-2 focus:ring-green-100"
                >
                  <option value="NORMAL">Normale</option>
                  <option value="IMPORTANT">Importante</option>
                  <option value="URGENT">Urgente</option>
                </select>
              </div>

              <fieldset>
                <legend className="text-sm font-semibold text-slate-700">
                  Canaux
                </legend>
                <div className="mt-2 flex flex-wrap gap-2">
                  {(["IN_APP", "PUSH", "SMS"] as const).map((channel) => (
                    <label
                      key={channel}
                      className="flex min-h-10 items-center gap-2 rounded-lg border border-slate-200 px-3 text-sm text-slate-600"
                    >
                      <input
                        type="checkbox"
                        checked={channels.includes(channel)}
                        onChange={() => toggleChannel(channel)}
                        className="accent-green-600"
                      />
                      {channel === "IN_APP" ? "Dans l’application" : channel}
                      {channel !== "IN_APP" ? (
                        <span className="text-xs text-slate-400">(mock)</span>
                      ) : null}
                    </label>
                  ))}
                </div>
              </fieldset>

              {error ? (
                <p className="text-sm font-medium text-red-600">{error}</p>
              ) : null}
            </div>

            <DialogFooter>
              <DialogClose
                render={
                  <Button type="button" variant="outline">
                    Annuler
                  </Button>
                }
              />
              <Button
                type="button"
                onClick={send}
                className="bg-ivogo-green text-white hover:bg-green-700"
              >
                <Send className="size-4" aria-hidden="true" />
                Envoyer
              </Button>
            </DialogFooter>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}
