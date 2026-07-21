import type { ChatRoomStatus } from "@/features/chat/types";

const POST_TRIP_OPEN_WINDOW_MS = 24 * 60 * 60 * 1000;

type ChatAvailabilityParams = {
  tripStatus: string;
  completedAt?: string;
  hasConfirmedReservation?: boolean;
};

type ChatAvailability = {
  status: ChatRoomStatus;
  label: string;
  description: string;
};

export function getChatAvailability(
  params: ChatAvailabilityParams
): ChatAvailability {
  if (params.hasConfirmedReservation === false) {
    return {
      status: "LOCKED",
      label: "Verrouillé",
      description: "Le chat sera disponible après paiement de la réservation.",
    };
  }

  if (params.tripStatus === "COMPLETED") {
    const completedAtMs = params.completedAt
      ? new Date(params.completedAt).getTime()
      : Number.NaN;
    const isReadOnly =
      Number.isFinite(completedAtMs) &&
      Date.now() - completedAtMs > POST_TRIP_OPEN_WINDOW_MS;

    if (isReadOnly) {
      return {
        status: "READ_ONLY",
        label: "Lecture seule",
        description:
          "Ce chat est en lecture seule. Le trajet est terminé depuis plus de 24h.",
      };
    }

    return {
      status: "OPEN",
      label: "Ouvert",
      description:
        "Le chat reste ouvert 24h après la fin du trajet.",
    };
  }

  if (
    params.tripStatus === "PUBLISHED" ||
    params.tripStatus === "BOARDING" ||
    params.tripStatus === "STARTED"
  ) {
    return {
      status: "OPEN",
      label: "Ouvert",
      description:
        "Le chat est ouvert. Vous pouvez envoyer des messages texte ou vocaux.",
    };
  }

  return {
    status: "LOCKED",
    label: "Verrouillé",
    description: "Le chat sera disponible après paiement de la réservation.",
  };
}
