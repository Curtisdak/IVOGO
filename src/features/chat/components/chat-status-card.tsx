import { Lock, MessageCircle, ShieldCheck } from "lucide-react";
import type { LucideIcon } from "lucide-react";

import type { ChatRoomStatus } from "@/features/chat/types";

type ChatStatusCardProps = {
  status: ChatRoomStatus;
};

const statusConfig: Record<
  ChatRoomStatus,
  { Icon: LucideIcon; title: string; description: string; tone: string }
> = {
  OPEN: {
    Icon: MessageCircle,
    title: "Chat ouvert",
    description:
      "Le chat est ouvert. Vous pouvez envoyer des messages texte ou vocaux. Les messages vocaux sont limités à 1 minute.",
    tone: "bg-green-50 text-ivogo-green",
  },
  READ_ONLY: {
    Icon: ShieldCheck,
    title: "Lecture seule",
    description:
      "Ce chat est en lecture seule. Le trajet est terminé depuis plus de 24h.",
    tone: "bg-slate-100 text-slate-600",
  },
  LOCKED: {
    Icon: Lock,
    title: "Chat verrouillé",
    description:
      "Le chat sera disponible après paiement de la réservation.",
    tone: "bg-orange-50 text-ivogo-orange",
  },
};

export function ChatStatusCard({ status }: ChatStatusCardProps) {
  const config = statusConfig[status];

  return (
    <section className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
      <div className="flex gap-3">
        <div
          className={`flex size-10 shrink-0 items-center justify-center rounded-lg ${config.tone}`}
        >
          <config.Icon className="size-5" aria-hidden="true" />
        </div>
        <div className="space-y-2 text-sm leading-5 text-slate-600">
          <p className="font-semibold text-ivogo-black">{config.title}</p>
          <p>{config.description}</p>
          <p>
            Après 24h, les anciens messages restent lisibles, mais les nouveaux
            messages sont bloqués.
          </p>
        </div>
      </div>
    </section>
  );
}
