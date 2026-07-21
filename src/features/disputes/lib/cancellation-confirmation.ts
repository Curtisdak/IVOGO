import type {
  CancellationResponse,
  DisputeStatus,
} from "@/features/disputes/types";

type SuggestedCancellationStatus = Exclude<DisputeStatus, "RESOLVED">;

export function analyzeCancellationResponses(
  responses: CancellationResponse[]
): {
  suggestedStatus: SuggestedCancellationStatus;
  reason: string;
} {
  if (responses.length === 0) {
    return {
      suggestedStatus: "PENDING_CONFIRMATION",
      reason: "Aucune réponse voyageur n'a encore été reçue.",
    };
  }

  if (responses.every((response) => response.answer === "TRIP_DID_NOT_HAPPEN")) {
    return {
      suggestedStatus: "CREDIT_APPROVED",
      reason: "Tous les voyageurs indiquent que le trajet n'a pas eu lieu.",
    };
  }

  if (responses.every((response) => response.answer === "TRIP_HAPPENED")) {
    return {
      suggestedStatus: "CREDIT_REJECTED",
      reason: "Tous les voyageurs indiquent que le trajet a eu lieu.",
    };
  }

  return {
    suggestedStatus: "UNDER_REVIEW",
    reason:
      "Les réponses sont contradictoires ou incertaines. Une vérification manuelle est nécessaire.",
  };
}
