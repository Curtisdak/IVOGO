"use client";

import { BellRing, Check, CheckCheck } from "lucide-react";
import { useEffect, useMemo, useState } from "react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  markAdminNotificationRead,
  readNotificationsForUser,
} from "@/features/admin/lib/admin-storage";
import type { AdminNotification } from "@/features/admin/types";
import { readUserProfile } from "@/features/users/lib/user-storage";
import { cn } from "@/lib/utils";

type NotificationFilter = "ALL" | "UNREAD";

export function NotificationsView() {
  const [notifications, setNotifications] = useState<AdminNotification[]>([]);
  const [userId, setUserId] = useState("");
  const [filter, setFilter] = useState<NotificationFilter>("ALL");
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const timeoutId = window.setTimeout(() => {
      const profile = readUserProfile();
      setUserId(profile.id);
      setNotifications(
        readNotificationsForUser({ userId: profile.id, roles: profile.roles })
      );
      setReady(true);
    }, 0);

    return () => window.clearTimeout(timeoutId);
  }, []);

  const unreadCount = notifications.filter(
    (notification) => !notification.readByUserIds.includes(userId)
  ).length;
  const visibleNotifications = useMemo(
    () =>
      filter === "UNREAD"
        ? notifications.filter(
            (notification) => !notification.readByUserIds.includes(userId)
          )
        : notifications,
    [filter, notifications, userId]
  );

  function markRead(notificationId: string) {
    markAdminNotificationRead(notificationId, userId);
    setNotifications((current) =>
      current.map((notification) =>
        notification.id === notificationId &&
        !notification.readByUserIds.includes(userId)
          ? {
              ...notification,
              readByUserIds: [...notification.readByUserIds, userId],
            }
          : notification
      )
    );
  }

  function markAllRead() {
    notifications.forEach((notification) => {
      if (!notification.readByUserIds.includes(userId)) {
        markAdminNotificationRead(notification.id, userId);
      }
    });
    setNotifications((current) =>
      current.map((notification) => ({
        ...notification,
        readByUserIds: notification.readByUserIds.includes(userId)
          ? notification.readByUserIds
          : [...notification.readByUserIds, userId],
      }))
    );
  }

  return (
    <div className="space-y-4 px-5 py-5">
      <div className="flex items-center justify-between gap-3">
        <div>
          <p className="text-sm text-slate-500">
            {unreadCount > 0
              ? `${unreadCount} notification${unreadCount > 1 ? "s" : ""} non lue${unreadCount > 1 ? "s" : ""}`
              : "Vous êtes à jour"}
          </p>
        </div>
        {unreadCount > 0 ? (
          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={markAllRead}
            className="text-ivogo-green"
          >
            <CheckCheck className="size-4" aria-hidden="true" />
            Tout lire
          </Button>
        ) : null}
      </div>

      <div className="grid grid-cols-2 rounded-lg bg-slate-100 p-1">
        {(["ALL", "UNREAD"] as const).map((value) => (
          <button
            key={value}
            type="button"
            onClick={() => setFilter(value)}
            className={cn(
              "h-10 rounded-md text-sm font-semibold transition",
              filter === value
                ? "bg-white text-ivogo-black shadow-sm"
                : "text-slate-500"
            )}
          >
            {value === "ALL" ? "Toutes" : `Non lues (${unreadCount})`}
          </button>
        ))}
      </div>

      {!ready ? (
        <p className="py-10 text-center text-sm text-slate-500">
          Chargement des notifications...
        </p>
      ) : visibleNotifications.length === 0 ? (
        <div className="ivogo-card px-6 py-12 text-center">
          <span className="mx-auto flex size-12 items-center justify-center rounded-full bg-green-50 text-ivogo-green">
            <BellRing className="size-6" aria-hidden="true" />
          </span>
          <h2 className="mt-4 font-semibold text-ivogo-black">
            Aucune notification
          </h2>
          <p className="mt-2 text-sm text-slate-500">
            Les messages importants d’IvoGo apparaîtront ici.
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {visibleNotifications.map((notification) => {
            const isRead = notification.readByUserIds.includes(userId);
            return (
              <article
                key={notification.id}
                className={cn(
                  "rounded-lg border bg-white p-4 shadow-sm",
                  isRead
                    ? "border-slate-200"
                    : notification.priority === "URGENT"
                      ? "border-red-200"
                      : "border-orange-200"
                )}
              >
                <div className="flex items-start gap-3">
                  <span
                    className={cn(
                      "flex size-10 shrink-0 items-center justify-center rounded-lg",
                      notification.priority === "URGENT"
                        ? "bg-red-50 text-red-600"
                        : "bg-orange-50 text-ivogo-orange"
                    )}
                  >
                    <BellRing className="size-5" aria-hidden="true" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h2 className="font-semibold text-ivogo-black">
                        {notification.title}
                      </h2>
                      {!isRead ? (
                        <span className="size-2 rounded-full bg-ivogo-orange" />
                      ) : null}
                    </div>
                    <p className="mt-2 text-sm leading-6 text-slate-600">
                      {notification.message}
                    </p>
                    <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        {notification.priority !== "NORMAL" ? (
                          <Badge
                            variant="outline"
                            className={cn(
                              "text-[10px] uppercase",
                              notification.priority === "URGENT"
                                ? "border-red-200 bg-red-50 text-red-700"
                                : "border-orange-200 bg-orange-50 text-orange-700"
                            )}
                          >
                            {notification.priority === "URGENT"
                              ? "Urgent"
                              : "Important"}
                          </Badge>
                        ) : null}
                        <time className="text-xs text-slate-400">
                          {formatDate(notification.createdAt)}
                        </time>
                      </div>
                      {!isRead ? (
                        <button
                          type="button"
                          onClick={() => markRead(notification.id)}
                          className="inline-flex items-center gap-1 text-xs font-semibold text-ivogo-green"
                        >
                          <Check className="size-4" aria-hidden="true" />
                          Marquer comme lue
                        </button>
                      ) : null}
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}

function formatDate(value: string) {
  return new Intl.DateTimeFormat("fr-CI", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(new Date(value));
}
