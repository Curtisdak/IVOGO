"use client";

import {
  BarChart3,
  BellRing,
  Car,
  Flag,
  Gauge,
  MessageSquareWarning,
  Route,
  Star,
  Users,
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

import { IvoGoLogo } from "@/components/shared/ivogo-logo";
import { cn } from "@/lib/utils";

const adminLinks = [
  { href: "/admin", label: "Dashboard", Icon: Gauge },
  { href: "/admin/drivers", label: "Conducteurs", Icon: Car },
  { href: "/admin/reports", label: "Signalements", Icon: Flag },
  { href: "/admin/disputes", label: "Litiges", Icon: MessageSquareWarning },
  { href: "/admin/users", label: "Utilisateurs", Icon: Users },
  { href: "/admin/trips", label: "Trajets", Icon: Route },
  { href: "/admin/reviews", label: "Avis", Icon: Star },
  { href: "/admin/notifications", label: "Notifications", Icon: BellRing },
  { href: "/admin/analytics", label: "Analytics", Icon: BarChart3 },
];

export function AdminSidebar({ mobile = false }: { mobile?: boolean }) {
  const pathname = usePathname();

  return (
    <nav
      aria-label="Navigation admin"
      className={cn(
        mobile
          ? "flex gap-1 overflow-x-auto border-b border-slate-200 bg-white px-3 py-2 lg:hidden"
          : "sticky top-0 hidden h-dvh w-64 shrink-0 flex-col bg-ivogo-black p-5 text-white lg:flex"
      )}
    >
      {!mobile ? (
        <div className="mb-8">
          <IvoGoLogo
            priority
            iconClassName="h-10 w-8"
            wordmarkClassName="text-2xl text-white"
          />
          <p className="mt-1 text-xs font-semibold uppercase text-white/50">Administration</p>
        </div>
      ) : null}
      <div className={cn(mobile ? "flex gap-1" : "grid gap-1")}>
        {adminLinks.map(({ href, label, Icon }) => {
          const active = href === "/admin" ? pathname === href : pathname.startsWith(href);
          return (
            <Link
              key={href}
              href={href}
              className={cn(
                "flex shrink-0 items-center gap-2 rounded-lg px-3 py-2.5 text-sm font-semibold transition",
                mobile
                  ? active
                    ? "bg-ivogo-black text-white"
                    : "text-slate-600 hover:bg-slate-100"
                  : active
                    ? "bg-white/12 text-white"
                    : "text-white/65 hover:bg-white/8 hover:text-white"
              )}
            >
              <Icon className="size-4 shrink-0" aria-hidden="true" />
              {label}
            </Link>
          );
        })}
      </div>
      {!mobile ? (
        <p className="mt-auto rounded-lg border border-white/10 bg-white/5 p-3 text-xs leading-5 text-white/55">
          Démo admin. Les autorisations sécurisées seront connectées en production.
        </p>
      ) : null}
    </nav>
  );
}
