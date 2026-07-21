"use client";

import { LockKeyhole, ShieldAlert } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { setAdminDemoLoggedIn } from "@/features/admin/lib/admin-storage";

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("admin@ivogo.ci");
  const [password, setPassword] = useState("demo-admin");

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!email.trim() || !password.trim()) return;
    // In production, admin access must use Clerk roles or a secure backend authorization system.
    setAdminDemoLoggedIn(true);
    router.push("/admin");
  }

  return (
    <main className="flex min-h-dvh items-center justify-center bg-slate-100 p-5">
      <section className="w-full max-w-md rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
        <span className="flex size-12 items-center justify-center rounded-lg bg-ivogo-black text-white">
          <LockKeyhole className="size-6" aria-hidden="true" />
        </span>
        <h1 className="mt-5 text-3xl font-semibold text-ivogo-black">Admin IvoGo</h1>
        <p className="mt-2 text-sm leading-6 text-slate-500">Connexion démo pour gérer la plateforme.</p>

        <form onSubmit={submit} className="mt-6 space-y-4">
          <div className="space-y-2">
            <Label htmlFor="adminEmail">Email</Label>
            <Input id="adminEmail" type="email" required value={email} onChange={(event) => setEmail(event.target.value)} />
          </div>
          <div className="space-y-2">
            <Label htmlFor="adminPassword">Mot de passe</Label>
            <Input id="adminPassword" type="password" required value={password} onChange={(event) => setPassword(event.target.value)} />
          </div>
          <Button type="submit" size="lg" className="w-full bg-ivogo-green text-white hover:bg-green-700">Se connecter</Button>
        </form>

        <div className="mt-5 flex gap-3 rounded-lg border border-orange-200 bg-orange-50 p-3 text-sm leading-5 text-slate-600">
          <ShieldAlert className="mt-0.5 size-5 shrink-0 text-ivogo-orange" aria-hidden="true" />
          <p>Démo uniquement — aucune vraie authentification n’est encore connectée.</p>
        </div>
      </section>
    </main>
  );
}
