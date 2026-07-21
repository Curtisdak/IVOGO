"use client";

import { Bell } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";

import { readNotificationsForUser } from "@/features/admin/lib/admin-storage";
import { readUserProfile } from "@/features/users/lib/user-storage";

export function NotificationBell() {
  const [unreadCount, setUnreadCount] = useState(0);

  useEffect(() => {
    const timeoutId = window.setTimeout(() => {
      const profile = readUserProfile();
      const notifications = readNotificationsForUser({
        userId: profile.id,
        roles: profile.roles,
      });

      setUnreadCount(
        notifications.filter(
          (notification) => !notification.readByUserIds.includes(profile.id)
        ).length
      );
    }, 0);

    return () => window.clearTimeout(timeoutId);
  }, []);

  return (
    <Link
      href="/notifications"
      aria-label={
        unreadCount > 0
          ? `Notifications, ${unreadCount} non lue${unreadCount > 1 ? "s" : ""}`
          : "Notifications"
      }
      className="relative flex size-10 items-center justify-center rounded-lg border border-slate-200 bg-white text-ivogo-black transition hover:bg-slate-50"
    >
      <Bell className="size-5" aria-hidden="true" />
      {unreadCount > 0 ? (
        <span className="absolute -right-1 -top-1 flex min-w-5 items-center justify-center rounded-full bg-ivogo-orange px-1 text-[10px] font-bold leading-5 text-ivogo-black">
          {unreadCount > 9 ? "9+" : unreadCount}
        </span>
      ) : null}
    </Link>
  );
}
