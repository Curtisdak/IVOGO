"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { ChevronLeft } from "lucide-react";

type MobileHeaderProps = {
  title?: string;
  backHref?: string;
  action?: ReactNode;
};

export function MobileHeader({ title, backHref, action }: MobileHeaderProps) {
  return (
    <header className="relative flex h-14 items-center justify-between border-b border-slate-200 bg-white px-5">
      <div className="z-10 flex min-w-0 items-center gap-3">
        {backHref ? (
          <Link
            href={backHref}
            aria-label="Retour"
            className="flex size-10 items-center justify-center rounded-lg text-ivogo-black transition hover:bg-slate-100"
          >
            <ChevronLeft className="size-6" aria-hidden="true" />
          </Link>
        ) : null}
      </div>
      {title ? (
        <p className="pointer-events-none absolute inset-x-16 truncate text-center text-base font-semibold text-ivogo-black">
          {title}
        </p>
      ) : null}
      <div className="z-10 flex min-w-11 justify-end">{action}</div>
    </header>
  );
}
