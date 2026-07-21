"use client";

import { MessageCircle } from "lucide-react";
import { useEffect, useState } from "react";

import { MobileHeader } from "@/components/layout/mobile-header";
import { MobileShell } from "@/components/layout/mobile-shell";
import { EmptyState } from "@/components/shared/empty-state";
import { MotionSection } from "@/components/shared/motion-section";
import { ChatListCard } from "@/features/chat/components/chat-list-card";
import { readStoredChatMessages } from "@/features/chat/lib/chat-storage";
import { getMockChatRooms } from "@/features/chat/mock-chats";
import type { ChatMessage, ChatRoom } from "@/features/chat/types";

export function MessagesPageView() {
  const [ready, setReady] = useState(false);
  const [rooms, setRooms] = useState<ChatRoom[]>([]);

  useEffect(() => {
    const timeoutId = window.setTimeout(() => {
      setRooms(
        getMockChatRooms().map((room) => {
          const storedMessages = readStoredChatMessages(room.id);
          const latestStoredMessage = storedMessages[storedMessages.length - 1];

          if (!latestStoredMessage) {
            return room;
          }

          return {
            ...room,
            lastMessagePreview: getMessagePreview(latestStoredMessage),
            lastMessageAt: latestStoredMessage.createdAt,
            unreadCount: 0,
          };
        })
      );
      setReady(true);
    }, 0);

    return () => window.clearTimeout(timeoutId);
  }, []);

  return (
    <MobileShell withBottomNav>
      <MobileHeader title="Messages" />
      <div className="space-y-5 px-5 pb-8 pt-2">
        <MotionSection>
          <p className="text-sm font-semibold text-ivogo-orange">IvoGo Chat</p>
          <h1 className="mt-2 text-3xl font-semibold leading-9 text-ivogo-black">
            Messages
          </h1>
          <p className="mt-3 text-sm leading-6 text-slate-500">
            Discutez avec votre conducteur et les voyageurs de vos trajets.
          </p>
        </MotionSection>

        <MotionSection delay={0.08}>
          <section className="rounded-lg border border-orange-100 bg-orange-50 p-4">
            <div className="flex gap-3">
              <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-ivogo-orange text-ivogo-black">
                <MessageCircle className="size-5" aria-hidden="true" />
              </div>
              <div className="space-y-1 text-sm leading-5 text-slate-700">
                <p className="font-semibold text-ivogo-black">
                  Règles du chat
                </p>
                <p>
                  Le chat reste ouvert 24h après la fin du trajet. Les messages
                  vocaux sont limités à 1 minute.
                </p>
              </div>
            </div>
          </section>
        </MotionSection>

        <MotionSection delay={0.16}>
          {!ready ? (
            <p className="text-sm text-slate-500">Chargement des chats...</p>
          ) : rooms.length === 0 ? (
            <EmptyState
              title="Aucun chat pour le moment"
              description="Les conversations apparaîtront après une réservation confirmée."
              Icon={MessageCircle}
            />
          ) : (
            <div className="grid gap-3">
              {rooms.map((room) => (
                <ChatListCard key={room.id} room={room} />
              ))}
            </div>
          )}
        </MotionSection>
      </div>
    </MobileShell>
  );
}

function getMessagePreview(message: ChatMessage) {
  if (message.type === "VOICE") {
    return "Message vocal";
  }

  return message.content ?? "Nouveau message";
}
