import { Car, UserRound } from "lucide-react";

import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import type { ChatParticipant } from "@/features/chat/types";

type ParticipantStripProps = {
  participants: ChatParticipant[];
};

export function ParticipantStrip({ participants }: ParticipantStripProps) {
  return (
    <section>
      <p className="mb-2 text-sm font-semibold text-ivogo-black">
        {participants.length} participants
      </p>
      <div className="divide-y divide-slate-100 rounded-lg border border-slate-200">
        {participants.map((participant) => {
          const isDriver = participant.role === "DRIVER";
          const Icon = isDriver ? Car : UserRound;

          return (
            <div key={participant.id} className="flex items-center gap-3 px-3 py-2.5">
              <Avatar className="size-10">
                <AvatarImage
                  src={participant.avatarUrl}
                  alt={participant.firstName}
                />
                <AvatarFallback className="bg-slate-100 font-semibold text-slate-600">
                  {participant.firstName.slice(0, 2).toUpperCase()}
                </AvatarFallback>
              </Avatar>
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-semibold text-ivogo-black">
                  {participant.firstName}
                  {participant.isCurrentUser ? (
                    <span className="font-normal text-slate-400"> · Vous</span>
                  ) : null}
                </p>
                <p className="mt-0.5 text-xs text-slate-500">
                  {isDriver ? "Conducteur du trajet" : "Voyageur confirmé"}
                </p>
              </div>
              <Badge
                variant="outline"
                className={
                  isDriver
                    ? "border-orange-200 bg-orange-50 text-orange-700"
                    : "border-green-200 bg-green-50 text-green-700"
                }
              >
                <Icon className="size-3" aria-hidden="true" />
                {isDriver ? "Conducteur" : "Voyageur"}
              </Badge>
            </div>
          );
        })}
      </div>
    </section>
  );
}
