"use client";

import { LockKeyhole } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";
import { useEffect, useState } from "react";

import { buttonVariants } from "@/components/ui/button";
import { AdminSidebar } from "@/features/admin/components/admin-sidebar";
import { AdminTopbar } from "@/features/admin/components/admin-topbar";
import { isAdminDemoLoggedIn } from "@/features/admin/lib/admin-storage";
import { cn } from "@/lib/utils";

export function AdminShell({ children }: { children: ReactNode }) {
  const [ready, setReady] = useState(false);
  const [loggedIn, setLoggedIn] = useState(false);

  useEffect(() => {
    const timeoutId = window.setTimeout(() => {
      setLoggedIn(isAdminDemoLoggedIn());
      setReady(true);
    }, 0);
    return () => window.clearTimeout(timeoutId);
  }, []);

  if (!ready) {
    return <div className="min-h-dvh bg-slate-50 p-8 text-sm text-slate-500">Chargement de la console...</div>;
  }

  if (!loggedIn) {
    return (
      <main className="flex min-h-dvh items-center justify-center bg-slate-100 p-5">
        <section className="w-full max-w-md rounded-lg border border-slate-200 bg-white p-6 text-center shadow-sm">
          <span className="mx-auto flex size-12 items-center justify-center rounded-lg bg-orange-50 text-ivogo-orange">
            <LockKeyhole className="size-6" aria-hidden="true" />
          </span>
          <h1 className="mt-4 text-xl font-semibold text-ivogo-black">Accès admin requis</h1>
          <p className="mt-2 text-sm leading-6 text-slate-500">
            Cette console de démonstration nécessite une connexion admin locale.
          </p>
          <Link
            href="/admin/login"
            className={cn(buttonVariants({ size: "lg" }), "mt-5 w-full bg-ivogo-green text-white")}
          >
            Ouvrir la connexion admin
          </Link>
        </section>
      </main>
    );
  }

  return (
    <main className="min-h-dvh bg-slate-50 text-ivogo-black">
      <div className="flex min-h-dvh">
        <AdminSidebar />
        <div className="min-w-0 flex-1">
          <AdminTopbar />
          <AdminSidebar mobile />
          <div className="mx-auto w-full max-w-[1600px] p-4 md:p-6">{children}</div>
        </div>
      </div>
    </main>
  );
}
