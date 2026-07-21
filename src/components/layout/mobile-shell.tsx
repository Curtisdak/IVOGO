"use client";

import type { ReactNode } from "react";

import { BottomNav } from "@/components/layout/bottom-nav";
import { cn } from "@/lib/utils";

type MobileShellProps = {
  children: ReactNode;
  withBottomNav?: boolean;
  className?: string;
  contentClassName?: string;
};

export function MobileShell({
  children,
  withBottomNav = false,
  className,
  contentClassName,
}: MobileShellProps) {
  return (
    <main className="min-h-dvh w-full min-w-0 overflow-x-hidden bg-slate-100 text-ivogo-black">
      <div
        className={cn(
          "mx-auto flex min-h-dvh w-full min-w-0 max-w-[430px] flex-col bg-ivogo-light",
          className
        )}
      >
        <div
          className={cn(
            "min-w-0 flex-1",
            contentClassName,
            withBottomNav &&
              "pb-[calc(4.5rem+env(safe-area-inset-bottom))]"
          )}
        >
          {children}
        </div>
        {withBottomNav ? <BottomNav /> : null}
      </div>
    </main>
  );
}
