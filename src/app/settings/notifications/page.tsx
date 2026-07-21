"use client";

import {
  BellRing,
  Car,
  Gift,
  MessageCircle,
  TicketCheck,
} from "lucide-react";
import { useEffect, useState } from "react";

import { MobileHeader } from "@/components/layout/mobile-header";
import { MobileShell } from "@/components/layout/mobile-shell";
import { MotionSection } from "@/components/shared/motion-section";
import { NotificationToggleCard } from "@/features/settings/components/notification-toggle-card";
import { defaultAppSettings } from "@/features/settings/mock-settings";
import {
  readAppSettings,
  saveAppSettings,
} from "@/features/settings/lib/settings-storage";
import type { AppSettings } from "@/features/settings/types";

type NotificationKey = keyof AppSettings["notifications"];

const notificationRows: Array<{
  key: NotificationKey;
  title: string;
  description: string;
  Icon: typeof BellRing;
}> = [
  {
    key: "reservationUpdates",
    title: "Mises à jour de réservation",
    description: "Paiement, QR Code et confirmation",
    Icon: TicketCheck,
  },
  {
    key: "tripReminders",
    title: "Rappels de trajet",
    description: "Départ proche et point de rendez-vous",
    Icon: BellRing,
  },
  {
    key: "chatMessages",
    title: "Messages du chat",
    description: "Nouveaux messages de groupe",
    Icon: MessageCircle,
  },
  {
    key: "driverUpdates",
    title: "Actualités conducteur",
    description: "Vérification, passagers et embarquement",
    Icon: Car,
  },
  {
    key: "promotions",
    title: "Promotions et offres",
    description: "Offres futures et nouveautés IvoGo",
    Icon: Gift,
  },
];

export default function NotificationSettingsPage() {
  const [settings, setSettings] = useState<AppSettings>(defaultAppSettings);

  useEffect(() => {
    const timeoutId = window.setTimeout(() => {
      setSettings(readAppSettings());
    }, 0);

    return () => window.clearTimeout(timeoutId);
  }, []);

  function updateNotification(key: NotificationKey, checked: boolean) {
    setSettings((currentSettings) => {
      const nextSettings = {
        ...currentSettings,
        notifications: {
          ...currentSettings.notifications,
          [key]: checked,
        },
      };

      saveAppSettings(nextSettings);
      return nextSettings;
    });
  }

  return (
    <MobileShell>
      <MobileHeader backHref="/settings" title="Notifications" />
      <div className="space-y-5 px-5 pb-8 pt-2">
        <MotionSection>
          <p className="text-sm font-semibold text-ivogo-orange">Alertes</p>
          <h1 className="mt-2 text-3xl font-semibold leading-9 text-ivogo-black">
            Notifications
          </h1>
          <p className="mt-3 text-sm leading-6 text-slate-500">
            Choisissez les alertes que vous souhaitez recevoir.
          </p>
        </MotionSection>

        <MotionSection delay={0.08} className="grid gap-3">
          {notificationRows.map(({ key, title, description, Icon }) => (
            <NotificationToggleCard
              key={key}
              title={title}
              description={description}
              Icon={Icon}
              checked={settings.notifications[key]}
              onCheckedChange={(checked) => updateNotification(key, checked)}
            />
          ))}
        </MotionSection>

        <MotionSection delay={0.16}>
          <p className="rounded-lg bg-orange-50 p-4 text-sm leading-5 text-slate-600">
            Plus tard, ces préférences seront utilisées avec les notifications
            SMS, push ou email selon les options disponibles.
          </p>
        </MotionSection>
      </div>
    </MobileShell>
  );
}
