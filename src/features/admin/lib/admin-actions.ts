import { DEMO_ADMIN_NAME } from "@/features/admin/mock-admin";
import {
  addAdminNotification,
  addAdminAction,
  updateAdminDriverStatus,
  updateAdminUser,
  updateReviewModerationState,
  updateTripModerationState,
} from "@/features/admin/lib/admin-storage";
import type {
  AdminTargetType,
  AdminUserStatus,
  ReviewModerationStatus,
  TripModerationStatus,
  AdminNotification,
} from "@/features/admin/types";
import { updateBoardingTripStatus } from "@/features/bookings/lib/boarding-storage";
import { updateDisputeStatus } from "@/features/disputes/lib/dispute-storage";
import type { DisputeStatus } from "@/features/disputes/types";
import type { DriverStatus } from "@/features/drivers/types";
import { updateReportStatus } from "@/features/reports/lib/report-storage";
import type { ReportStatus } from "@/features/reports/types";
import { updateStoredDriverTripStatus } from "@/features/trips/lib/trip-storage";

export function decideDriverVerification(params: {
  driverId: string;
  status: Extract<DriverStatus, "VERIFIED" | "REJECTED">;
  note?: string;
}) {
  updateAdminDriverStatus(params.driverId, params.status, params.note);
  recordAdminAction({
    actionType: params.status === "VERIFIED" ? "DRIVER_APPROVED" : "DRIVER_REJECTED",
    targetType: "DRIVER",
    targetId: params.driverId,
    note: params.note,
  });
}

export function decideReport(params: {
  reportId: string;
  status: ReportStatus;
  note?: string;
}) {
  updateReportStatus(params.reportId, params.status);
  recordAdminAction({
    actionType: `REPORT_${params.status}`,
    targetType: "REPORT",
    targetId: params.reportId,
    note: params.note,
  });
}

export function decideDispute(params: {
  disputeId: string;
  status: DisputeStatus;
  note?: string;
}) {
  // In production, credit approval must be done server-side and written to the credit ledger.
  // This prototype records only the reviewed decision and its audit event.
  updateDisputeStatus(params.disputeId, params.status);
  recordAdminAction({
    actionType: `DISPUTE_${params.status}`,
    targetType: "DISPUTE",
    targetId: params.disputeId,
    note: params.note,
  });
}

export function decideUserStatus(params: {
  userId: string;
  status: AdminUserStatus;
  note?: string;
}) {
  updateAdminUser(params.userId, params.status, params.note);
  recordAdminAction({
    actionType: `USER_${params.status}`,
    targetType: "USER",
    targetId: params.userId,
    note: params.note,
  });
}

export function decideTripModeration(params: {
  tripId: string;
  status: TripModerationStatus;
  note?: string;
}) {
  updateTripModerationState(params.tripId, params.status);
  if (params.status === "UNDER_REVIEW") {
    updateBoardingTripStatus(params.tripId, "UNDER_REVIEW");
    updateStoredDriverTripStatus(params.tripId, "UNDER_REVIEW");
  }
  recordAdminAction({
    actionType: `TRIP_${params.status}`,
    targetType: "TRIP",
    targetId: params.tripId,
    note: params.note,
  });
}

export function decideReviewModeration(params: {
  reviewId: string;
  status: ReviewModerationStatus;
  note?: string;
}) {
  updateReviewModerationState(params.reviewId, params.status);
  recordAdminAction({
    actionType: `REVIEW_${params.status}`,
    targetType: "REVIEW",
    targetId: params.reviewId,
    note: params.note,
  });
}

export function sendAdminNotification(
  notification: Omit<AdminNotification, "id" | "adminName" | "readByUserIds" | "createdAt">
) {
  const createdAt = new Date().toISOString();
  const savedNotification: AdminNotification = {
    ...notification,
    id: `admin-notification-${createdAt.replace(/\D/g, "")}`,
    adminName: DEMO_ADMIN_NAME,
    readByUserIds: [],
    createdAt,
  };

  addAdminNotification(savedNotification);
  recordAdminAction({
    actionType: "NOTIFICATION_SENT",
    targetType: "NOTIFICATION",
    targetId: savedNotification.id,
    note: `${savedNotification.audience}: ${savedNotification.title}`,
  });

  return savedNotification;
}

function recordAdminAction(params: {
  actionType: string;
  targetType: AdminTargetType;
  targetId: string;
  note?: string;
}) {
  const createdAt = new Date().toISOString();
  addAdminAction({
    id: `admin-action-${createdAt.replace(/\D/g, "")}`,
    adminName: DEMO_ADMIN_NAME,
    actionType: params.actionType,
    targetType: params.targetType,
    targetId: params.targetId,
    note: params.note,
    createdAt,
  });
}
