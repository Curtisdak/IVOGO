"use client";

import {
  ArrowLeft,
  ChevronDown,
  Flag,
  ShieldCheck,
  UsersRound,
} from "lucide-react";
import Link from "next/link";

import {
  Avatar,
  AvatarBadge,
  AvatarFallback,
  AvatarImage,
} from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button, buttonVariants } from "@/components/ui/button";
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
import { ParticipantStrip } from "@/features/chat/components/participant-strip";
import type { ChatRoom, ChatRoomStatus } from "@/features/chat/types";
import { cn } from "@/lib/utils";

type ChatHeaderProps = {
  room: ChatRoom;
};

const statusConfig: Record<
  ChatRoomStatus,
  { label: string; dotClassName: string; badgeClassName: string }
> = {
  OPEN: {
    label: "Chat ouvert",
    dotClassName: "bg-green-500",
    badgeClassName: "border-green-200 bg-green-50 text-green-700",
  },
  READ_ONLY: {
    label: "Lecture seule",
    dotClassName: "bg-slate-400",
    badgeClassName: "border-slate-200 bg-slate-100 text-slate-600",
  },
  LOCKED: {
    label: "Verrouillé",
    dotClassName: "bg-orange-500",
    badgeClassName: "border-orange-200 bg-orange-50 text-orange-700",
  },
};

export function ChatHeader({ room }: ChatHeaderProps) {
  const status = statusConfig[room.status];
  const driver =
    room.participants.find((participant) => participant.role === "DRIVER") ??
    room.participants[0];

  return (
    <header className="z-30 border-b border-white/10 bg-ivogo-black px-2 py-2 text-white shadow-sm">
      <div className="flex min-h-12 items-center gap-1">
        <Link
          href="/messages"
          aria-label="Retour aux messages"
          className="flex size-10 shrink-0 items-center justify-center rounded-full text-white/80 transition hover:bg-white/10 hover:text-white"
        >
          <ArrowLeft className="size-5" aria-hidden="true" />
        </Link>

        <Dialog>
          <DialogTrigger
            render={
              <button
                type="button"
                className="flex min-w-0 flex-1 items-center gap-3 rounded-lg px-1 py-1 text-left transition hover:bg-white/5"
              />
            }
          >
            <Avatar className="size-10">
              <AvatarImage src={driver?.avatarUrl} alt={driver?.firstName ?? "Groupe"} />
              <AvatarFallback className="bg-ivogo-orange text-sm font-bold text-ivogo-black">
                {driver?.firstName.slice(0, 2).toUpperCase() ?? "IG"}
              </AvatarFallback>
              <AvatarBadge className="size-4 bg-ivogo-green text-white ring-ivogo-black">
                <UsersRound className="size-2.5" aria-hidden="true" />
              </AvatarBadge>
            </Avatar>
            <span className="min-w-0 flex-1">
              <span className="flex items-center gap-1">
                <span className="truncate text-sm font-semibold text-white">
                  {room.routeLabel}
                </span>
                <ChevronDown className="size-3.5 shrink-0 text-white/40" aria-hidden="true" />
              </span>
              <span className="mt-0.5 flex items-center gap-1.5 text-xs text-white/60">
                <span className={cn("size-1.5 rounded-full", status.dotClassName)} />
                {room.participants.length} participants · {status.label}
              </span>
            </span>
          </DialogTrigger>

          <DialogContent>
            <DialogHeader>
              <DialogTitle>Détails du groupe</DialogTitle>
              <DialogDescription>
                Conversation du trajet {room.routeLabel}
              </DialogDescription>
            </DialogHeader>

            <div className="flex items-center justify-between gap-3 rounded-lg bg-slate-50 p-3">
              <div className="flex items-center gap-3">
                <span className="flex size-10 items-center justify-center rounded-lg bg-green-50 text-ivogo-green">
                  <ShieldCheck className="size-5" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-sm font-semibold text-ivogo-black">
                    Groupe IvoGo sécurisé
                  </p>
                  <p className="mt-1 text-xs text-slate-500">
                    Ouvert après confirmation de la réservation
                  </p>
                </div>
              </div>
              <Badge variant="outline" className={status.badgeClassName}>
                {status.label}
              </Badge>
            </div>

            <ParticipantStrip participants={room.participants} />

            <DialogFooter>
              <DialogClose render={<Button type="button" variant="outline" />}>
                Fermer
              </DialogClose>
              <Link
                href={`/reports/new?source=chat&tripId=${room.tripId}`}
                className={cn(
                  buttonVariants({ variant: "destructive" }),
                  "gap-2"
                )}
              >
                <Flag className="size-4" aria-hidden="true" />
                Signaler le chat
              </Link>
            </DialogFooter>
          </DialogContent>
        </Dialog>

        <Link
          href={`/reports/new?source=chat&tripId=${room.tripId}`}
          aria-label="Signaler un problème"
          title="Signaler un problème"
          className="flex size-10 shrink-0 items-center justify-center rounded-full text-white/65 transition hover:bg-white/10 hover:text-ivogo-orange"
        >
          <Flag className="size-4" aria-hidden="true" />
        </Link>
      </div>
    </header>
  );
}
