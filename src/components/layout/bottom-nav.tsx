"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Home as HomeIcon,
  MessageCircle,
  Search,
  User,
  WalletCards,
} from "lucide-react";

import { cn } from "@/lib/utils";

const items = [
  { label: "Accueil", href: "/home", Icon: HomeIcon },
  { label: "Rechercher", href: "/trips", Icon: Search },
  { label: "Crédit", href: "/credit", Icon: WalletCards },
  { label: "Messages", href: "/messages", Icon: MessageCircle },
  { label: "Profil", href: "/profile", Icon: User },
];

export function BottomNav() {
  const pathname = usePathname();

  return (
    <nav
      aria-label="Navigation principale"
      className="fixed inset-x-0 bottom-0 z-40 mx-auto w-full max-w-[430px] border-t border-slate-200 bg-white/95 shadow-[0_-8px_24px_rgba(15,23,42,0.08)] backdrop-blur"
    >
      <div className="grid grid-cols-5 px-1 pb-[max(0.375rem,env(safe-area-inset-bottom))] pt-1.5">
        {items.map(({ label, href, Icon }) => {
          const active =
            pathname === href ||
            (href === "/trips" && pathname.startsWith("/trips")) ||
            (href === "/messages" && pathname.startsWith("/messages")) ||
            (href === "/credit" && pathname.startsWith("/credit")) ||
            (href === "/profile" && pathname.startsWith("/profile"));

          return (
            <Link
              key={href}
              href={href}
              aria-current={active ? "page" : undefined}
              className={cn(
                "relative flex min-h-14 min-w-0 flex-col items-center justify-center gap-1 rounded-lg px-0.5 text-[11px] font-medium transition",
                active
                  ? "text-ivogo-orange"
                  : "text-slate-500 hover:bg-slate-100 hover:text-ivogo-black"
              )}
            >
              <span
                className={cn(
                  "flex size-8 items-center justify-center rounded-lg",
                  active ? "bg-orange-50" : ""
                )}
              >
                <Icon className="size-5" strokeWidth={2.25} aria-hidden="true" />
              </span>
              {href === "/messages" ? (
                <span className="absolute right-[18%] top-1 flex size-5 items-center justify-center rounded-full bg-ivogo-orange text-[10px] font-bold text-ivogo-black ring-2 ring-white">
                  3
                </span>
              ) : null}
              <span className="w-full truncate text-center">{label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
