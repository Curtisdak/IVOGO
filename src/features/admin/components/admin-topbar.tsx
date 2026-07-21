"use client";

import { LogOut, ShieldCheck } from "lucide-react";
import { useRouter } from "next/navigation";

import { Button } from "@/components/ui/button";
import { setAdminDemoLoggedIn } from "@/features/admin/lib/admin-storage";
import { DEMO_ADMIN_NAME } from "@/features/admin/mock-admin";

export function AdminTopbar() {
  const router = useRouter();

  function logout() {
    setAdminDemoLoggedIn(false);
    router.push("/admin/login");
  }

  return (
    <header className="flex min-h-16 items-center justify-between gap-4 border-b border-slate-200 bg-white px-4 md:px-6">
      <div className="flex min-w-0 items-center gap-3">
        <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-green-50 text-ivogo-green">
          <ShieldCheck className="size-5" aria-hidden="true" />
        </span>
        <div className="min-w-0">
          <p className="truncate text-sm font-semibold text-ivogo-black">Console IvoGo</p>
          <p className="truncate text-xs text-slate-500">{DEMO_ADMIN_NAME} · mode démo</p>
        </div>
      </div>
      <Button type="button" variant="ghost" size="sm" onClick={logout} title="Se déconnecter">
        <LogOut className="size-4" aria-hidden="true" />
        <span className="hidden sm:inline">Déconnexion</span>
      </Button>
    </header>
  );
}
