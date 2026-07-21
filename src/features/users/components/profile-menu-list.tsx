import Link from "next/link";
import type { LucideIcon } from "lucide-react";
import {
  CreditCard,
  HelpCircle,
  MessageCircle,
  Settings,
  ShieldAlert,
  Star,
  UserPen,
} from "lucide-react";

type ProfileMenuItem = {
  label: string;
  description: string;
  href: string;
  Icon: LucideIcon;
};

const items: ProfileMenuItem[] = [
  {
    label: "Modifier mon profil",
    description: "Photo, ville, bio et email",
    href: "/profile/edit",
    Icon: UserPen,
  },
  {
    label: "Crédit IvoGo",
    description: "Voir votre solde et l'historique",
    href: "/credit",
    Icon: CreditCard,
  },
  {
    label: "Mes messages",
    description: "Chats de groupe des trajets",
    href: "/messages",
    Icon: MessageCircle,
  },
  {
    label: "Mes avis",
    description: "Avis reçus et donnés",
    href: "/reviews/my-reviews",
    Icon: Star,
  },
  {
    label: "Signalements et litiges",
    description: "Signaler un problème et suivre vos dossiers",
    href: "/reports",
    Icon: ShieldAlert,
  },
  {
    label: "Paramètres",
    description: "Notifications et confidentialité",
    href: "/settings",
    Icon: Settings,
  },
  {
    label: "Aide et sécurité",
    description: "Règles de confiance IvoGo",
    href: "/settings/privacy",
    Icon: HelpCircle,
  },
];

export function ProfileMenuList() {
  return (
    <section className="grid gap-2">
      {items.map(({ label, description, href, Icon }) => (
        <Link
          key={href}
          href={href}
          className="flex items-center gap-3 rounded-lg border border-slate-200 bg-white p-4 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
        >
          <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-slate-600">
            <Icon className="size-5" aria-hidden="true" />
          </div>
          <div className="min-w-0">
            <p className="font-semibold text-ivogo-black">{label}</p>
            <p className="mt-1 text-sm leading-5 text-slate-500">
              {description}
            </p>
          </div>
        </Link>
      ))}
    </section>
  );
}
