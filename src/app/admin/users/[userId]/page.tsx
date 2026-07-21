"use client";

import { ArrowLeft, BadgeCheck, Car, Flag, ShieldAlert, Star, UserRound } from "lucide-react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";

import { Button, buttonVariants } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { AdminEmptyState } from "@/features/admin/components/admin-empty-state";
import { AdminSectionHeader } from "@/features/admin/components/admin-section-header";
import { AdminShell } from "@/features/admin/components/admin-shell";
import { AdminStatusBadge } from "@/features/admin/components/admin-status-badge";
import { AdminWarningCard } from "@/features/admin/components/admin-warning-card";
import { decideUserStatus } from "@/features/admin/lib/admin-actions";
import { readAdminUserById } from "@/features/admin/lib/admin-storage";
import type { AdminUserRecord, AdminUserStatus } from "@/features/admin/types";
import { readReports } from "@/features/reports/lib/report-storage";
import type { Report } from "@/features/reports/types";
import { readReviews } from "@/features/reviews/lib/review-storage";
import type { Review } from "@/features/reviews/types";
import { mockTrips, type MockTrip } from "@/features/trips/mock-trips";
import { cn } from "@/lib/utils";

export default function AdminUserDetailPage() {
  const { userId } = useParams<{ userId: string }>();
  const [user, setUser] = useState<AdminUserRecord | null>(null);
  const [reports, setReports] = useState<Report[]>([]);
  const [reviews, setReviews] = useState<Review[]>([]);
  const [trips, setTrips] = useState<MockTrip[]>([]);
  const [note, setNote] = useState("");
  const [ready, setReady] = useState(false);
  const [success, setSuccess] = useState(false);
  useEffect(() => { const timeoutId = window.setTimeout(() => { const nextUser = readAdminUserById(userId); setUser(nextUser); if (nextUser) { setNote(nextUser.internalNote ?? ""); setReports(readReports().filter((report) => report.userId === userId || report.reportedUserId === userId || report.userName === nextUser.name || report.reportedUserName === nextUser.name)); setReviews(readReviews().filter((review) => review.reviewerId === userId || review.revieweeId === userId || review.reviewerName === nextUser.name || review.revieweeName === nextUser.name)); setTrips(mockTrips.filter((trip) => trip.driver.id === userId)); } setReady(true); }, 0); return () => window.clearTimeout(timeoutId); }, [userId]);
  function changeStatus(status: AdminUserStatus) { decideUserStatus({ userId, status, note: note.trim() || undefined }); setUser(readAdminUserById(userId)); setSuccess(true); }
  return (
    <AdminShell><div className="space-y-6"><Link href="/admin/users" className={cn(buttonVariants({ variant: "ghost", size: "sm" }))}><ArrowLeft className="size-4" aria-hidden="true" />Retour aux utilisateurs</Link>{!ready ? <p className="text-sm text-slate-500">Chargement du compte...</p> : !user ? <AdminEmptyState title="Utilisateur introuvable" description="Ce compte n’existe pas dans les données admin locales." Icon={UserRound} /> : <><AdminSectionHeader title={user.name} description={user.roles.join(" · ")} action={<AdminStatusBadge status={user.status} />} />{success ? <p className="rounded-lg border border-green-200 bg-green-50 p-3 text-sm font-semibold text-green-700">Statut et note enregistrés.</p> : null}<div className="grid gap-6 xl:grid-cols-[1fr_380px]"><div className="space-y-6">
      <section className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm"><div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4"><Info label="Téléphone" value={user.phone} /><Info label="Téléphone vérifié" value={user.phoneVerified ? "Oui" : "Non"} /><Info label="Note" value={`${user.rating} / 5`} /><Info label="Trajets terminés" value={String(user.completedTrips)} /></div></section>
      <section className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm"><h2 className="flex items-center gap-2 font-semibold text-ivogo-black"><BadgeCheck className="size-5 text-ivogo-green" aria-hidden="true" />Notes de confiance</h2><ul className="mt-3 space-y-2 text-sm text-slate-600">{user.trustNotes.map((item) => <li key={item}>• {item}</li>)}</ul></section>
      <RelatedSection title="Signalements impliquant ce compte" Icon={Flag} empty="Aucun signalement lié.">{reports.map((report) => <Link key={report.id} href={`/admin/reports/${report.id}`} className="block rounded-lg bg-slate-50 p-3 text-sm font-semibold text-slate-700 hover:bg-slate-100">{report.title}</Link>)}</RelatedSection>
      <RelatedSection title="Avis impliquant ce compte" Icon={Star} empty="Aucun avis lié.">{reviews.map((review) => <div key={review.id} className="rounded-lg bg-slate-50 p-3 text-sm text-slate-600"><strong>{review.reviewerName} → {review.revieweeName}</strong><span className="ml-2">{review.rating}/5</span></div>)}</RelatedSection>
      <RelatedSection title="Trajets conducteur" Icon={Car} empty="Aucun trajet conducteur lié.">{trips.map((trip) => <Link key={trip.id} href={`/admin/trips/${trip.id}`} className="block rounded-lg bg-slate-50 p-3 text-sm font-semibold text-slate-700">{trip.fromCity} → {trip.toCity}</Link>)}</RelatedSection>
    </div><div className="h-fit space-y-4 xl:sticky xl:top-6"><section className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm"><h2 className="font-semibold text-ivogo-black">Actions sur le compte</h2><div className="mt-4 space-y-2"><Label htmlFor="userAdminNote">Note interne</Label><Textarea id="userAdminNote" value={note} onChange={(event) => setNote(event.target.value)} className="min-h-28" placeholder="Contexte pour le journal d’audit" /></div><div className="mt-4 grid gap-2"><Button type="button" variant="outline" onClick={() => changeStatus("WATCHLIST")}><ShieldAlert className="size-4" aria-hidden="true" />Ajouter à la surveillance</Button><Button type="button" variant="destructive" onClick={() => changeStatus("SUSPENDED")}>Suspendre le compte</Button><Button type="button" onClick={() => changeStatus("ACTIVE")} className="bg-ivogo-green text-white hover:bg-green-700">Réactiver le compte</Button></div></section><AdminWarningCard>La suspension d’un compte doit être protégée par une autorisation admin sécurisée en production.</AdminWarningCard></div></div></>}</div></AdminShell>
  );
}

function Info({ label, value }: { label: string; value: string }) { return <div><p className="text-xs font-medium uppercase text-slate-400">{label}</p><p className="mt-1 text-sm font-semibold text-slate-700">{value}</p></div>; }
function RelatedSection({ title, Icon, empty, children }: { title: string; Icon: typeof Flag; empty: string; children: React.ReactNode }) { return <section className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm"><h2 className="flex items-center gap-2 font-semibold text-ivogo-black"><Icon className="size-5 text-ivogo-green" aria-hidden="true" />{title}</h2><div className="mt-3 grid gap-2">{Array.isArray(children) && children.length === 0 ? <p className="text-sm text-slate-500">{empty}</p> : children}</div></section>; }
