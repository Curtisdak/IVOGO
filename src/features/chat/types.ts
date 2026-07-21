export type ChatRoomStatus = "LOCKED" | "OPEN" | "READ_ONLY";

export type ChatTripStatus = "PUBLISHED" | "BOARDING" | "STARTED" | "COMPLETED";

export type ChatParticipantRole = "DRIVER" | "TRAVELER";

export type ChatMessageType = "TEXT" | "VOICE" | "SYSTEM";

export type ChatMessageStatus = "SENT" | "BLOCKED";

export type ChatParticipant = {
  id: string;
  firstName: string;
  role: ChatParticipantRole;
  avatarUrl?: string;
  isCurrentUser?: boolean;
};

export type ChatRoom = {
  id: string;
  tripId: string;
  routeLabel: string;
  driverName: string;
  status: ChatRoomStatus;
  tripStatus: ChatTripStatus;
  completedAt?: string;
  participants: ChatParticipant[];
  lastMessagePreview: string;
  lastMessageAt: string;
  unreadCount: number;
};

export type ChatMessage = {
  id: string;
  chatRoomId: string;
  senderId: string;
  senderName: string;
  senderRole: ChatParticipantRole;
  type: ChatMessageType;
  content?: string;
  audioUrl?: string;
  audioDurationSeconds?: number;
  createdAt: string;
  status: ChatMessageStatus;
};
