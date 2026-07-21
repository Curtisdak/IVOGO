export type ReportCategory =
  | "DRIVER_NO_SHOW"
  | "TRAVELER_NO_SHOW"
  | "PRICE_CHANGED"
  | "DANGEROUS_BEHAVIOR"
  | "HARASSMENT"
  | "FAKE_PROFILE"
  | "VEHICLE_NOT_MATCHING"
  | "QR_CODE_PROBLEM"
  | "PAYMENT_CONFUSION"
  | "SUSPICIOUS_CANCELLATION"
  | "REVIEW_ABUSE"
  | "CHAT_ABUSE"
  | "OTHER";

export type ReportStatus = "OPEN" | "UNDER_REVIEW" | "RESOLVED" | "REJECTED";

export type ReportPriority = "LOW" | "MEDIUM" | "HIGH";

export type ReportSource =
  | "TRIP"
  | "CHAT"
  | "REVIEW"
  | "PROFILE"
  | "PAYMENT"
  | "OTHER";

export type Report = {
  id: string;
  userId: string;
  userName: string;
  tripId?: string;
  bookingId?: string;
  reportedUserId?: string;
  reportedUserName?: string;
  category: ReportCategory;
  title: string;
  description: string;
  status: ReportStatus;
  priority: ReportPriority;
  source: ReportSource;
  createdAt: string;
  updatedAt: string;
};
