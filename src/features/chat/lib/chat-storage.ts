import type { ChatMessage } from "@/features/chat/types";

const CHAT_MESSAGES_STORAGE_KEY = "ivogo.chatMessages";

type StoredChatMessages = Record<string, ChatMessage[]>;

function readStoredMessages(): StoredChatMessages {
  if (typeof window === "undefined") {
    return {};
  }

  try {
    const rawMessages = window.localStorage.getItem(CHAT_MESSAGES_STORAGE_KEY);

    return rawMessages ? (JSON.parse(rawMessages) as StoredChatMessages) : {};
  } catch {
    return {};
  }
}

function writeStoredMessages(messages: StoredChatMessages) {
  if (typeof window === "undefined") {
    return;
  }

  window.localStorage.setItem(
    CHAT_MESSAGES_STORAGE_KEY,
    JSON.stringify(messages)
  );
}

export function readStoredChatMessages(chatRoomId: string): ChatMessage[] {
  return readStoredMessages()[chatRoomId] ?? [];
}

export function appendStoredTextMessage(message: ChatMessage) {
  if (message.type !== "TEXT") {
    return;
  }

  const messages = readStoredMessages();
  const roomMessages = messages[message.chatRoomId] ?? [];

  writeStoredMessages({
    ...messages,
    [message.chatRoomId]: [...roomMessages, message],
  });
}

export function createLocalTextMessage(params: {
  chatRoomId: string;
  senderId: string;
  senderName: string;
  senderRole: ChatMessage["senderRole"];
  content: string;
}): ChatMessage {
  return {
    id: `local-text-${Date.now().toString(36)}`,
    chatRoomId: params.chatRoomId,
    senderId: params.senderId,
    senderName: params.senderName,
    senderRole: params.senderRole,
    type: "TEXT",
    content: params.content,
    createdAt: new Date().toISOString(),
    status: "SENT",
  };
}

export function createLocalVoiceMessage(params: {
  chatRoomId: string;
  senderId: string;
  senderName: string;
  senderRole: ChatMessage["senderRole"];
  audioUrl: string;
  audioDurationSeconds: number;
}): ChatMessage {
  return {
    id: `local-voice-${Date.now().toString(36)}`,
    chatRoomId: params.chatRoomId,
    senderId: params.senderId,
    senderName: params.senderName,
    senderRole: params.senderRole,
    type: "VOICE",
    audioUrl: params.audioUrl,
    audioDurationSeconds: params.audioDurationSeconds,
    createdAt: new Date().toISOString(),
    status: "SENT",
  };
}
