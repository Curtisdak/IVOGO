export type CancellationAnswer =
  | "TRIP_DID_NOT_HAPPEN"
  | "TRIP_HAPPENED"
  | "NOT_SURE";

export type CancellationResponse = {
  id: string;
  disputeId: string;
  tripId: string;
  userId: string;
  userName: string;
  role: "TRAVELER" | "DRIVER";
  answer: CancellationAnswer;
  comment?: string;
  createdAt: string;
};

export type DisputeType =
  | "DRIVER_CANCELLATION"
  | "NO_SHOW"
  | "PRICE_CHANGED"
  | "OTHER";

export type DisputeStatus =
  | "PENDING_CONFIRMATION"
  | "UNDER_REVIEW"
  | "CREDIT_APPROVED"
  | "CREDIT_REJECTED"
  | "RESOLVED";

export type Dispute = {
  id: string;
  tripId: string;
  bookingId?: string;
  openedByUserId: string;
  openedByName: string;
  type: DisputeType;
  status: DisputeStatus;
  responses: CancellationResponse[];
  createdAt: string;
  updatedAt: string;
};
