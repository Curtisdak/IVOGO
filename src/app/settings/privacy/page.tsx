"use client";

import {
  Camera,
  CreditCard,
  Lock,
  MessageCircle,
  Phone,
  QrCode,
  ShieldCheck,
} from "lucide-react";
import { useEffect, useState } from "react";

import { MobileHeader } from "@/components/layout/mobile-header";
import { MobileShell } from "@/components/layout/mobile-shell";
import { MotionSection } from "@/components/shared/motion-section";
import { Switch } from "@/components/ui/switch";
import { PrivacyRuleCard } from "@/features/settings/components/privacy-rule-card";
import { defaultAppSettings } from "@/features/settings/mock-settings";
import {
  readAppSettings,
  saveAppSettings,
} from "@/features/settings/lib/settings-storage";
import type { AppSettings } from "@/features/settings/types";

type PrivacyKey = keyof AppSettings["privacy"];

const privacyRules = [
  {
    title: "Téléphone protégé",
    description:
      "Votre numéro n'est pas affiché directement dans le chat IvoGo.",
    Icon: Phone,
  },
  {
    title: "Chat sécurisé",
    description:
      "Les numéros, emails et liens WhatsApp sont bloqués pour éviter les abus.",
    Icon: MessageCircle,
  },
  {
    title: "Photo obligatoire",
    description:
      "Les photos de profil aident conducteurs et voyageurs à se reconnaître au point de départ.",
    Icon: Camera,
  },
  {
    title: "QR Code d'embarquement",
    description:
      "Le conducteur scanne le QR Code pour confirmer que le voyageur a bien réservé.",
    Icon: QrCode,
  },
  {
    title: "Paiement du trajet",
    description:
      "IvoGo encaisse uniquement les frais de réservation. Le prix du trajet est payé directement au conducteur.",
    Icon: ShieldCheck,
  },
  {
    title: "Crédit IvoGo",
    description:
      "Le Crédit IvoGo n'est pas de l'argent cash. Il sert seulement à payer de futures réservations.",
    Icon: CreditCard,
  },
];

export default function PrivacySettingsPage() {
  const [settings, setSettings] = useState<AppSettings>(defaultAppSettings);

  useEffect(() => {
    const timeoutId = window.setTimeout(() => {
      setSettings(readAppSettings());
    }, 0);

    return () => window.clearTimeout(timeoutId);
  }, []);

  function updatePrivacy(key: PrivacyKey, checked: boolean) {
    setSettings((currentSettings) => {
      const nextSettings = {
        ...currentSettings,
        privacy: {
          ...currentSettings.privacy,
          [key]: checked,
        },
      };

      saveAppSettings(nextSettings);
      return nextSettings;
    });
  }

  return (
    <MobileShell>
      <MobileHeader backHref="/settings" title="Confidentialité" />
      <div className="space-y-5 px-5 pb-8 pt-2">
        <MotionSection>
          <p className="text-sm font-semibold text-ivogo-orange">Sécurité</p>
          <h1 className="mt-2 text-3xl font-semibold leading-9 text-ivogo-black">
            Confidentialité et sécurité
          </h1>
          <p className="mt-3 text-sm leading-6 text-slate-500">
            IvoGo protège votre numéro dans le chat et limite le partage
            d&apos;informations sensibles.
          </p>
        </MotionSection>

        <MotionSection delay={0.08} className="grid gap-3">
          {privacyRules.map((rule) => (
            <PrivacyRuleCard
              key={rule.title}
              title={rule.title}
              description={rule.description}
              Icon={rule.Icon}
            />
          ))}
        </MotionSection>

        <MotionSection delay={0.16}>
          <section className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
            <div className="flex gap-3">
              <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-orange-50 text-ivogo-orange">
                <Lock className="size-5" aria-hidden="true" />
              </div>
              <div className="min-w-0 flex-1">
                <p className="font-semibold text-ivogo-black">
                  Préférences de confidentialité
                </p>
                <div className="mt-4 grid gap-3">
                  <PrivacyToggle
                    label="Afficher ma photo uniquement aux trajets confirmés"
                    checked={
                      settings.privacy.showProfilePhotoToConfirmedTripsOnly
                    }
                    onCheckedChange={(checked) =>
                      updatePrivacy(
                        "showProfilePhotoToConfirmedTripsOnly",
                        checked
                      )
                    }
                  />
                  <PrivacyToggle
                    label="Autoriser les notes après les trajets"
                    checked={settings.privacy.allowRatingAfterTrips}
                    onCheckedChange={(checked) =>
                      updatePrivacy("allowRatingAfterTrips", checked)
                    }
                  />
                </div>
              </div>
            </div>
          </section>
        </MotionSection>
      </div>
    </MobileShell>
  );
}

function PrivacyToggle({
  label,
  checked,
  onCheckedChange,
}: {
  label: string;
  checked: boolean;
  onCheckedChange: (checked: boolean) => void;
}) {
  return (
    <div className="flex items-center justify-between gap-3 rounded-lg bg-slate-50 p-3">
      <p className="text-sm font-semibold leading-5 text-ivogo-black">{label}</p>
      <Switch checked={checked} onCheckedChange={onCheckedChange} />
    </div>
  );
}
