"use client";

import { Send, Smile } from "lucide-react";
import { useRef, useState, type KeyboardEvent } from "react";

import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { ContactBlockWarning } from "@/features/chat/components/contact-block-warning";
import { VoiceRecorder } from "@/features/chat/components/voice-recorder";
import {
  appendStoredTextMessage,
  createLocalTextMessage,
  createLocalVoiceMessage,
} from "@/features/chat/lib/chat-storage";
import { filterChatMessage } from "@/features/chat/lib/message-filter";
import type { ChatMessage, ChatParticipant } from "@/features/chat/types";

type ChatInputProps = {
  chatRoomId: string;
  currentUser: ChatParticipant;
  onMessageCreated: (message: ChatMessage) => void;
};

const quickEmojis = ["😊", "👍", "🙏", "😂", "❤️", "🚗", "📍", "✅"];

export function ChatInput({
  chatRoomId,
  currentUser,
  onMessageCreated,
}: ChatInputProps) {
  const [content, setContent] = useState("");
  const [blocked, setBlocked] = useState(false);
  const [showEmojis, setShowEmojis] = useState(false);
  const textareaRef = useRef<HTMLTextAreaElement | null>(null);
  const hasContent = content.trim().length > 0;

  function submitTextMessage() {
    const trimmedContent = content.trim();
    const filterResult = filterChatMessage(trimmedContent);

    if (!filterResult.allowed) {
      if (filterResult.reason === "CONTACT_INFO") setBlocked(true);
      return;
    }

    const message = createLocalTextMessage({
      chatRoomId,
      senderId: currentUser.id,
      senderName: currentUser.firstName,
      senderRole: currentUser.role,
      content: trimmedContent,
    });

    appendStoredTextMessage(message);
    onMessageCreated(message);
    setContent("");
    setBlocked(false);
    setShowEmojis(false);
    if (textareaRef.current) textareaRef.current.style.height = "44px";
  }

  function submitVoiceMessage(params: {
    audioUrl: string;
    durationSeconds: number;
  }) {
    const message = createLocalVoiceMessage({
      chatRoomId,
      senderId: currentUser.id,
      senderName: currentUser.firstName,
      senderRole: currentUser.role,
      audioUrl: params.audioUrl,
      audioDurationSeconds: params.durationSeconds,
    });

    onMessageCreated(message);
  }

  function handleContentChange(value: string) {
    setContent(value);
    setBlocked(false);
    const textarea = textareaRef.current;
    if (textarea) {
      textarea.style.height = "44px";
      textarea.style.height = `${Math.min(textarea.scrollHeight, 112)}px`;
    }
  }

  function handleKeyDown(event: KeyboardEvent<HTMLTextAreaElement>) {
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault();
      if (hasContent) submitTextMessage();
    }
  }

  function insertEmoji(emoji: string) {
    const nextContent = `${content}${emoji}`;
    setContent(nextContent);
    window.requestAnimationFrame(() => textareaRef.current?.focus());
  }

  return (
    <div className="relative border-t border-white/10 bg-ivogo-black px-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] pt-2">
      {blocked ? (
        <div className="mb-2">
          <ContactBlockWarning onDismiss={() => setBlocked(false)} />
        </div>
      ) : null}

      {showEmojis ? (
        <div className="mb-2 grid grid-cols-8 gap-1 rounded-lg border border-white/10 bg-white p-2 shadow-lg">
          {quickEmojis.map((emoji) => (
            <button
              key={emoji}
              type="button"
              onClick={() => insertEmoji(emoji)}
              className="flex aspect-square items-center justify-center rounded-md text-xl transition hover:bg-slate-100"
              aria-label={`Insérer ${emoji}`}
            >
              {emoji}
            </button>
          ))}
        </div>
      ) : null}

      <div className="flex items-end gap-2">
        <div className="flex min-h-11 min-w-0 flex-1 items-end rounded-[22px] bg-white shadow-sm ring-1 ring-white/15">
          <button
            type="button"
            onClick={() => setShowEmojis((current) => !current)}
            aria-label="Afficher les emojis"
            aria-expanded={showEmojis}
            className="flex size-11 shrink-0 items-center justify-center rounded-full text-ivogo-orange transition hover:bg-orange-50"
          >
            <Smile className="size-5" aria-hidden="true" />
          </button>
          <Textarea
            ref={textareaRef}
            value={content}
            onChange={(event) => handleContentChange(event.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Message"
            rows={1}
            maxLength={600}
            aria-label="Message"
            className="h-11 min-h-11 max-h-28 resize-none border-0 bg-transparent px-0 py-3 text-sm shadow-none outline-none ring-0 focus-visible:ring-0"
          />
          {content.length > 450 ? (
            <span className="mb-3 mr-3 shrink-0 text-[10px] text-slate-400">
              {600 - content.length}
            </span>
          ) : null}
        </div>

        {hasContent ? (
          <Button
            type="button"
            size="icon-lg"
            onClick={submitTextMessage}
            className="size-11 rounded-full bg-ivogo-orange text-ivogo-black shadow-sm hover:bg-orange-400"
            aria-label="Envoyer le message"
          >
            <Send className="size-5" aria-hidden="true" />
          </Button>
        ) : (
          <VoiceRecorder onSend={submitVoiceMessage} />
        )}
      </div>
    </div>
  );
}
