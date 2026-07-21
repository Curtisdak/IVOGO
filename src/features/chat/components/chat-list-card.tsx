import Link from "next/link";
import { MessageCircle, Users } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import type { ChatRoom, ChatRoomStatus } from "@/features/chat/types";
import { cn } from "@/lib/utils";

type ChatListCardProps = {
  room: ChatRoom;
};

const statusConfig: Record<
  ChatRoomStatus,
  { label: string; className: string }
> = {
  OPEN: {
    label: "Ouvert",
    className: "bg-green-50 text-ivogo-green hover:bg-green-50",
  },
  READ_ONLY: {
    label: "Lecture seule",
    className: "bg-slate-100 text-slate-600 hover:bg-slate-100",
  },
  LOCKED: {
    label: "Verrouillé",
    className: "bg-orange-50 text-ivogo-orange hover:bg-orange-50",
  },
};

export function ChatListCard({ room }: ChatListCardProps) {
  const status = statusConfig[room.status];

  return (
    <Link
      href={`/messages/${room.tripId}`}
      className="block rounded-lg border border-slate-200 bg-white p-4 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="truncate text-base font-semibold text-ivogo-black">
            {room.routeLabel}
          </p>
          <p className="mt-1 text-sm text-slate-500">
            Conducteur: {room.driverName}
          </p>
        </div>
        <Badge className={status.className}>{status.label}</Badge>
      </div>

      <div className="mt-4 flex items-center gap-3 text-sm text-slate-500">
        <span className="inline-flex items-center gap-1">
          <Users className="size-4" aria-hidden="true" />
          {room.participants.length} participants
        </span>
        <span>{formatChatListTime(room.lastMessageAt)}</span>
      </div>

      <div className="mt-3 flex items-center gap-3">
        <MessageCircle className="size-4 shrink-0 text-ivogo-orange" />
        <p className="min-w-0 flex-1 truncate text-sm text-slate-600">
          {room.lastMessagePreview}
        </p>
        {room.unreadCount > 0 ? (
          <span
            className={cn(
              "flex size-6 shrink-0 items-center justify-center rounded-full",
              "bg-ivogo-orange text-xs font-semibold text-ivogo-black"
            )}
          >
            {room.unreadCount}
          </span>
        ) : null}
      </div>
    </Link>
  );
}

function formatChatListTime(value: string) {
  return new Intl.DateTimeFormat("fr-CI", {
    hour: "2-digit",
    minute: "2-digit",
  }).format(new Date(value));
}
