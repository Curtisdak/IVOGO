import { getChatAvailability } from "@/features/chat/lib/chat-status";
import type { ChatMessage, ChatRoom } from "@/features/chat/types";

const mockNow = new Date("2026-07-10T12:00:00.000Z").getTime();

export const mockChatRooms: ChatRoom[] = [
  {
    id: "chat-abj-bke-001",
    tripId: "abj-bke-001",
    routeLabel: "Abidjan → Bouaké",
    driverName: "Koffi",
    status: "OPEN",
    tripStatus: "PUBLISHED",
    participants: [
      { id: "driver-koffi", firstName: "Koffi", role: "DRIVER" },
      { id: "traveler-awa", firstName: "Awa", role: "TRAVELER", isCurrentUser: true },
      { id: "traveler-jean", firstName: "Jean", role: "TRAVELER" },
      { id: "traveler-mariam", firstName: "Mariam", role: "TRAVELER" },
    ],
    lastMessagePreview: "Parfait, on se retrouve au point de départ.",
    lastMessageAt: new Date(mockNow - 8 * 60 * 1000).toISOString(),
    unreadCount: 2,
  },
  {
    id: "chat-abj-yak-002",
    tripId: "abj-yak-002",
    routeLabel: "Abidjan → Yamoussoukro",
    driverName: "Serge",
    status: "OPEN",
    tripStatus: "BOARDING",
    participants: [
      { id: "driver-serge", firstName: "Serge", role: "DRIVER" },
      { id: "traveler-fatou", firstName: "Fatou", role: "TRAVELER" },
      { id: "traveler-didier", firstName: "Didier", role: "TRAVELER", isCurrentUser: true },
    ],
    lastMessagePreview: "J'arrive dans 10 minutes.",
    lastMessageAt: new Date(mockNow - 22 * 60 * 1000).toISOString(),
    unreadCount: 0,
  },
  {
    id: "chat-abj-spy-003",
    tripId: "abj-spy-003",
    routeLabel: "Abidjan → San-Pédro",
    driverName: "Alain",
    status: "READ_ONLY",
    tripStatus: "COMPLETED",
    completedAt: new Date(mockNow - 30 * 60 * 60 * 1000).toISOString(),
    participants: [
      { id: "driver-alain", firstName: "Alain", role: "DRIVER" },
      { id: "traveler-prisca", firstName: "Prisca", role: "TRAVELER", isCurrentUser: true },
      { id: "traveler-karim", firstName: "Karim", role: "TRAVELER" },
    ],
    lastMessagePreview: "Merci à tous, trajet terminé.",
    lastMessageAt: new Date(mockNow - 29 * 60 * 60 * 1000).toISOString(),
    unreadCount: 0,
  },
];

export const mockChatMessages: Record<string, ChatMessage[]> = {
  "chat-abj-bke-001": [
    createSystemMessage(
      "chat-abj-bke-001",
      "Réservation confirmée. Le chat de groupe est maintenant ouvert.",
      52
    ),
    createTextMessage({
      id: "msg-bke-driver-1",
      chatRoomId: "chat-abj-bke-001",
      senderId: "driver-koffi",
      senderName: "Koffi",
      senderRole: "DRIVER",
      content: "Bonjour à tous. Le départ est maintenu à 7h30 à Cocody Saint-Jean.",
      minutesAgo: 46,
    }),
    createTextMessage({
      id: "msg-bke-awa-1",
      chatRoomId: "chat-abj-bke-001",
      senderId: "traveler-awa",
      senderName: "Awa",
      senderRole: "TRAVELER",
      content: "Merci conducteur, je serai sur place à 7h15.",
      minutesAgo: 34,
    }),
    createVoiceMessage({
      id: "msg-bke-jean-voice-1",
      chatRoomId: "chat-abj-bke-001",
      senderId: "traveler-jean",
      senderName: "Jean",
      seconds: 18,
      minutesAgo: 12,
    }),
  ],
  "chat-abj-yak-002": [
    createSystemMessage(
      "chat-abj-yak-002",
      "Réservation confirmée. Le chat de groupe est maintenant ouvert.",
      75
    ),
    createTextMessage({
      id: "msg-yak-driver-1",
      chatRoomId: "chat-abj-yak-002",
      senderId: "driver-serge",
      senderName: "Serge",
      senderRole: "DRIVER",
      content: "Bonjour, je vous attends au parking derrière la station-service.",
      minutesAgo: 61,
    }),
    createTextMessage({
      id: "msg-yak-didier-1",
      chatRoomId: "chat-abj-yak-002",
      senderId: "traveler-didier",
      senderName: "Didier",
      senderRole: "TRAVELER",
      content: "J'arrive dans 10 minutes.",
      minutesAgo: 22,
    }),
    createVoiceMessage({
      id: "msg-yak-fatou-voice-1",
      chatRoomId: "chat-abj-yak-002",
      senderId: "traveler-fatou",
      senderName: "Fatou",
      seconds: 24,
      minutesAgo: 18,
    }),
  ],
  "chat-abj-spy-003": [
    createSystemMessage(
      "chat-abj-spy-003",
      "Réservation confirmée. Le chat de groupe est maintenant ouvert.",
      1900
    ),
    createTextMessage({
      id: "msg-spy-driver-1",
      chatRoomId: "chat-abj-spy-003",
      senderId: "driver-alain",
      senderName: "Alain",
      senderRole: "DRIVER",
      content: "Merci à tous, trajet terminé.",
      minutesAgo: 1740,
    }),
    createTextMessage({
      id: "msg-spy-prisca-1",
      chatRoomId: "chat-abj-spy-003",
      senderId: "traveler-prisca",
      senderName: "Prisca",
      senderRole: "TRAVELER",
      content: "Merci pour le trajet.",
      minutesAgo: 1735,
    }),
    createVoiceMessage({
      id: "msg-spy-karim-voice-1",
      chatRoomId: "chat-abj-spy-003",
      senderId: "traveler-karim",
      senderName: "Karim",
      seconds: 12,
      minutesAgo: 1728,
    }),
  ],
};

export function getMockChatRooms() {
  return mockChatRooms.map((room) => ({
    ...room,
    status: getChatAvailability({
      tripStatus: room.tripStatus,
      completedAt: room.completedAt,
    }).status,
  }));
}

export function findMockChatRoomByTripId(tripId: string) {
  return getMockChatRooms().find((room) => room.tripId === tripId) ?? null;
}

export function getMockMessagesForRoom(chatRoomId: string) {
  return mockChatMessages[chatRoomId] ?? [];
}

function createSystemMessage(
  chatRoomId: string,
  content: string,
  minutesAgo: number
): ChatMessage {
  return {
    id: `system-${chatRoomId}`,
    chatRoomId,
    senderId: "system",
    senderName: "IvoGo",
    senderRole: "DRIVER",
    type: "SYSTEM",
    content,
    createdAt: new Date(mockNow - minutesAgo * 60 * 1000).toISOString(),
    status: "SENT",
  };
}

function createTextMessage(params: {
  id: string;
  chatRoomId: string;
  senderId: string;
  senderName: string;
  senderRole: ChatMessage["senderRole"];
  content: string;
  minutesAgo: number;
}): ChatMessage {
  return {
    id: params.id,
    chatRoomId: params.chatRoomId,
    senderId: params.senderId,
    senderName: params.senderName,
    senderRole: params.senderRole,
    type: "TEXT",
    content: params.content,
    createdAt: new Date(mockNow - params.minutesAgo * 60 * 1000).toISOString(),
    status: "SENT",
  };
}

function createVoiceMessage(params: {
  id: string;
  chatRoomId: string;
  senderId: string;
  senderName: string;
  seconds: number;
  minutesAgo: number;
}): ChatMessage {
  return {
    id: params.id,
    chatRoomId: params.chatRoomId,
    senderId: params.senderId,
    senderName: params.senderName,
    senderRole: "TRAVELER",
    type: "VOICE",
    audioDurationSeconds: params.seconds,
    createdAt: new Date(mockNow - params.minutesAgo * 60 * 1000).toISOString(),
    status: "SENT",
  };
}
