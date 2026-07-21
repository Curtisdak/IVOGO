"use client";

import { ArrowDown, Lock, MessageCircle } from "lucide-react";
import {
  Fragment,
  useEffect,
  useMemo,
  useRef,
  useState,
  type RefObject,
} from "react";

import { MobileHeader } from "@/components/layout/mobile-header";
import { MobileShell } from "@/components/layout/mobile-shell";
import { EmptyState } from "@/components/shared/empty-state";
import { ChatHeader } from "@/features/chat/components/chat-header";
import { ChatInput } from "@/features/chat/components/chat-input";
import { MessageBubble } from "@/features/chat/components/message-bubble";
import { readStoredChatMessages } from "@/features/chat/lib/chat-storage";
import {
  findMockChatRoomByTripId,
  getMockMessagesForRoom,
} from "@/features/chat/mock-chats";
import type { ChatMessage, ChatParticipant, ChatRoom } from "@/features/chat/types";

type GroupChatViewProps = {
  tripId: string;
};

export function GroupChatView({ tripId }: GroupChatViewProps) {
  const [ready, setReady] = useState(false);
  const [room, setRoom] = useState<ChatRoom | null>(null);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [unreadMessageIds, setUnreadMessageIds] = useState<string[]>([]);
  const [showScrollButton, setShowScrollButton] = useState(false);
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const unreadRef = useRef<HTMLDivElement | null>(null);
  const initialScrollDoneRef = useRef(false);

  useEffect(() => {
    const timeoutId = window.setTimeout(() => {
      const nextRoom = findMockChatRoomByTripId(tripId);
      setRoom(nextRoom);

      if (nextRoom) {
        const loadedMessages = [
          ...getMockMessagesForRoom(nextRoom.id),
          ...readStoredChatMessages(nextRoom.id),
        ];
        const currentUser = getCurrentUser(nextRoom.participants);
        const incomingMessages = loadedMessages.filter(
          (message) =>
            message.type !== "SYSTEM" && message.senderId !== currentUser.id
        );

        setMessages(loadedMessages);
        setUnreadMessageIds(
          incomingMessages
            .slice(-nextRoom.unreadCount)
            .map((message) => message.id)
        );
      }

      setReady(true);
    }, 0);

    return () => window.clearTimeout(timeoutId);
  }, [tripId]);

  useEffect(() => {
    if (!ready) return;
    const frameId = window.requestAnimationFrame(() => {
      if (!initialScrollDoneRef.current && unreadRef.current) {
        unreadRef.current.scrollIntoView({ block: "start" });
        initialScrollDoneRef.current = true;
        return;
      }
      scrollToBottom(false);
      initialScrollDoneRef.current = true;
    });
    return () => window.cancelAnimationFrame(frameId);
  }, [messages.length, ready]);

  const sortedMessages = useMemo(
    () =>
      [...messages].sort(
        (first, second) =>
          new Date(first.createdAt).getTime() -
          new Date(second.createdAt).getTime()
      ),
    [messages]
  );

  if (!ready) {
    return (
      <MobileShell contentClassName="flex flex-col">
        <MobileHeader backHref="/messages" title="Chat" />
        <div className="px-5 py-8 text-sm text-slate-500">
          Chargement du chat...
        </div>
      </MobileShell>
    );
  }

  if (!room) {
    return (
      <MobileShell contentClassName="flex flex-col">
        <MobileHeader backHref="/messages" title="Chat" />
        <div className="px-5 py-8">
          <EmptyState
            title="Chat introuvable"
            description="Aucune conversation de démonstration ne correspond à ce trajet."
            Icon={MessageCircle}
          />
        </div>
      </MobileShell>
    );
  }

  const currentUser = getCurrentUser(room.participants);
  const firstUnreadMessageId = unreadMessageIds[0];

  function handleMessageCreated(message: ChatMessage) {
    setMessages((currentMessages) => [...currentMessages, message]);
    setShowScrollButton(false);
  }

  function handleScroll() {
    const container = scrollRef.current;
    if (!container) return;
    const distanceFromBottom =
      container.scrollHeight - container.scrollTop - container.clientHeight;
    setShowScrollButton(distanceFromBottom > 140);
  }

  function scrollToBottom(smooth = true) {
    scrollRef.current?.scrollTo({
      top: scrollRef.current.scrollHeight,
      behavior: smooth ? "smooth" : "auto",
    });
    setShowScrollButton(false);
  }

  return (
    <MobileShell
      className="h-dvh overflow-hidden bg-slate-100"
      contentClassName="flex min-h-0 flex-1 flex-col overflow-hidden"
    >
      <ChatHeader room={room} />

      <div className="relative flex min-h-0 flex-1 flex-col">
        <div
          ref={scrollRef}
          onScroll={handleScroll}
          className="flex-1 overflow-y-auto overscroll-contain bg-slate-100 px-3 py-4"
        >
          <div className="space-y-1.5">
            {sortedMessages.map((message, index) => {
              const previousMessage = sortedMessages[index - 1];
              const showDateDivider =
                !previousMessage ||
                !isSameDay(previousMessage.createdAt, message.createdAt);
              const showUnreadDivider = message.id === firstUnreadMessageId;
              const showAvatar =
                !previousMessage ||
                previousMessage.senderId !== message.senderId ||
                previousMessage.type === "SYSTEM" ||
                showDateDivider;
              const participant = room.participants.find(
                (item) => item.id === message.senderId
              );

              return (
                <Fragment key={message.id}>
                  {showDateDivider ? (
                    <DateDivider date={message.createdAt} />
                  ) : null}
                  {showUnreadDivider ? (
                    <UnreadDivider
                      count={unreadMessageIds.length}
                      markerRef={unreadRef}
                    />
                  ) : null}
                  <MessageBubble
                    message={message}
                    participant={participant}
                    isCurrentUser={message.senderId === currentUser.id}
                    showAvatar={showAvatar}
                  />
                </Fragment>
              );
            })}
          </div>
        </div>

        {showScrollButton ? (
          <button
            type="button"
            onClick={() => scrollToBottom()}
            aria-label="Aller aux messages récents"
            className="absolute bottom-3 right-3 flex size-10 items-center justify-center rounded-full border border-white/10 bg-ivogo-black text-white shadow-lg transition hover:bg-slate-800"
          >
            <ArrowDown className="size-5" aria-hidden="true" />
          </button>
        ) : null}
      </div>

      {room.status === "OPEN" ? (
        <ChatInput
          chatRoomId={room.id}
          currentUser={currentUser}
          onMessageCreated={handleMessageCreated}
        />
      ) : (
        <ReadOnlyInput status={room.status} />
      )}
    </MobileShell>
  );
}

function getCurrentUser(participants: ChatParticipant[]) {
  return (
    participants.find((participant) => participant.isCurrentUser) ??
    participants.find((participant) => participant.role === "TRAVELER") ??
    participants[0]
  );
}

function DateDivider({ date }: { date: string }) {
  return (
    <div className="flex justify-center py-2">
      <time
        dateTime={date}
        className="rounded-lg bg-ivogo-black px-3 py-1.5 text-[11px] font-semibold text-white/75 shadow-sm"
      >
        {formatConversationDate(date)}
      </time>
    </div>
  );
}

function UnreadDivider({
  count,
  markerRef,
}: {
  count: number;
  markerRef: RefObject<HTMLDivElement | null>;
}) {
  return (
    <div
      ref={markerRef}
      className="flex scroll-mt-3 items-center gap-3 py-2"
      role="separator"
    >
      <span className="h-px flex-1 bg-ivogo-orange/35" />
      <span className="text-[11px] font-semibold text-orange-700">
        {count} message{count > 1 ? "s" : ""} non lu{count > 1 ? "s" : ""}
      </span>
      <span className="h-px flex-1 bg-ivogo-orange/35" />
    </div>
  );
}

function ReadOnlyInput({ status }: { status: ChatRoom["status"] }) {
  const locked = status === "LOCKED";

  return (
    <div className="border-t border-white/10 bg-ivogo-black p-2">
      <div className="flex min-h-12 items-center justify-center gap-2 rounded-lg bg-white px-3 text-center text-xs leading-5 text-slate-500 shadow-sm">
        <Lock className="size-4 shrink-0 text-slate-400" aria-hidden="true" />
        <p>
          {locked
            ? "Disponible après paiement de la réservation."
            : "Conversation en lecture seule depuis la fin du trajet."}
        </p>
      </div>
    </div>
  );
}

function isSameDay(first: string, second: string) {
  const firstDate = new Date(first);
  const secondDate = new Date(second);
  return (
    firstDate.getFullYear() === secondDate.getFullYear() &&
    firstDate.getMonth() === secondDate.getMonth() &&
    firstDate.getDate() === secondDate.getDate()
  );
}

function formatConversationDate(value: string) {
  const date = new Date(value);
  const today = new Date();
  const yesterday = new Date();
  yesterday.setDate(today.getDate() - 1);

  if (isSameDay(date.toISOString(), today.toISOString())) return "Aujourd’hui";
  if (isSameDay(date.toISOString(), yesterday.toISOString())) return "Hier";

  return new Intl.DateTimeFormat("fr-CI", {
    day: "numeric",
    month: "long",
    year: date.getFullYear() === today.getFullYear() ? undefined : "numeric",
  }).format(date);
}
