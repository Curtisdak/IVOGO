import { CheckCheck, ShieldCheck } from "lucide-react";

import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@/components/ui/avatar";
import { AudioMessagePlayer } from "@/features/chat/components/audio-message-player";
import type { ChatMessage, ChatParticipant } from "@/features/chat/types";
import { cn } from "@/lib/utils";

type MessageBubbleProps = {
  message: ChatMessage;
  participant?: ChatParticipant;
  isCurrentUser: boolean;
  showAvatar?: boolean;
};

export function MessageBubble({
  message,
  participant,
  isCurrentUser,
  showAvatar = true,
}: MessageBubbleProps) {
  if (message.type === "SYSTEM") {
    return (
      <div className="mx-auto flex max-w-[88%] items-start gap-2 rounded-lg border border-orange-200 bg-orange-50 px-3 py-2 text-center text-xs leading-5 text-slate-600 shadow-sm">
        <ShieldCheck
          className="mt-0.5 size-3.5 shrink-0 text-ivogo-orange"
          aria-hidden="true"
        />
        <span>{message.content}</span>
      </div>
    );
  }

  return (
    <div
      className={cn(
        "flex items-end gap-1.5",
        isCurrentUser ? "justify-end pl-12" : "justify-start pr-12"
      )}
    >
      {!isCurrentUser ? (
        showAvatar ? (
          <Avatar size="sm" className="mb-0.5 size-7">
            <AvatarImage
              src={participant?.avatarUrl}
              alt={participant?.firstName ?? message.senderName}
            />
            <AvatarFallback className="bg-ivogo-black text-[10px] font-bold text-white">
              {message.senderName.slice(0, 2).toUpperCase()}
            </AvatarFallback>
          </Avatar>
        ) : (
          <span className="w-7 shrink-0" />
        )
      ) : null}

      <article
        className={cn(
          "relative max-w-full rounded-lg border px-2.5 py-2 shadow-sm",
          isCurrentUser
            ? "rounded-br-sm border-orange-200 bg-orange-100 text-ivogo-black"
            : "rounded-bl-sm border-slate-200 bg-white text-ivogo-black"
        )}
      >
        {!isCurrentUser ? (
          <p
            className={cn(
              "mb-1 text-xs font-semibold",
              message.senderRole === "DRIVER"
                ? "text-orange-700"
                : "text-ivogo-green"
            )}
          >
            {message.senderName}
            {message.senderRole === "DRIVER" ? " · Conducteur" : ""}
          </p>
        ) : null}

        {message.type === "VOICE" ? (
          <AudioMessagePlayer
            audioUrl={message.audioUrl}
            durationSeconds={message.audioDurationSeconds}
            isCurrentUser={isCurrentUser}
          />
        ) : (
          <p className="whitespace-pre-wrap break-words text-[14px] leading-5">
            {message.content}
          </p>
        )}

        <div
          className={cn(
            "mt-1 flex items-center justify-end gap-1 text-[10px]",
            isCurrentUser ? "text-slate-600" : "text-slate-400"
          )}
        >
          <time dateTime={message.createdAt}>
            {formatMessageTime(message.createdAt)}
          </time>
          {isCurrentUser && message.status === "SENT" ? (
            <CheckCheck className="size-3.5 text-ivogo-green" aria-label="Envoyé" />
          ) : null}
        </div>
      </article>
    </div>
  );
}

function formatMessageTime(value: string) {
  return new Intl.DateTimeFormat("fr-CI", {
    hour: "2-digit",
    minute: "2-digit",
  }).format(new Date(value));
}
