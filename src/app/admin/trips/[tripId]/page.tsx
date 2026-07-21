"use client";

import { ArrowLeft, Flag, MessageSquareWarning, QrCode, ShieldAlert, Users } from "lucide-react";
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
import { decideTripModeration } from "@/features/admin/lib/admin-actions";
import { readAdminTripRecords } from "@/features/admin/lib/admin-metrics";
import type { AdminTripRecord, TripModerationStatus } from "@/features/admin/types";
import { getPassengersWithStoredStatuses, type MockPassengerReservation } from "@/features/bookings/mock-passengers";
import { findMockChatRoomByTripId } from "@/features/chat/mock-chats";
import { readDisputes } from "@/features/disputes/lib/dispute-storage";
import type { Dispute } from "@/features/disputes/types";
import { readReports } from "@/features/reports/lib/report-storage";
import type { Report } from "@/features/reports/types";
import { findTripById } from "@/features/trips/mock-trips";
import { cn } from "@/lib/utils";

export default function AdminTripDetailPage() {
  const { tripId } = useParams<{ tripId: string }>();
  const [trip, setTrip] = useState<AdminTripRecord | null>(null);
  const [passengers, setPassengers] = useState<MockPassengerReservation[]>([]);
  const [reports, setReports] = useState<Report[]>([]);
  const [disputes, setDisputes] = useState<Dispute[]>([]);
  const [note, setNote] = useState("");
  const [ready, setReady] = useState(false);
  const [success, setSuccess] = useState(false);
  useEffect(() => { const timeoutId = window.setTimeout(() => { setTrip(readAdminTripRecords().find((item) => item.id === tripId) ?? null); setPassengers(getPassengersWithStoredStatuses(tripId)); setReports(readReports().filter((report) => report.tripId === tripId)); setDisputes(readDisputes().filter((dispute) => dispute.tripId === tripId)); setReady(true); }, 0); return () => window.clearTimeout(timeoutId); }, [tripId]);
  function moderate(status: TripModerationStatus) { decideTripModeration({ tripId, status, note: note.trim() || undefined }); setTrip(readAdminTripRecords().find((item) => item.id === tripId) ?? null); setSuccess(true); }
  const sourceTrip = findTripById(tripId);
  const chat = findMockChatRoomByTripId(tripId);
  const boarded = passengers.filter((passenger) => passenger.bookingStatus === "BOARDED" || passenger.bookingStatus === "COMPLETED");
  return (
    <AdminShell><div className="space-y-6"><Link href="/admin/trips" className={cn(buttonVariants({ variant: "ghost", size: "sm" }))}><ArrowLeft className="size-4" aria-hidden="true" />Retour aux trajets</Link>{!ready ? <p className="text-sm text-slate-500">Chargement du trajet...</p> : !trip ? <AdminEmptyState title="Trajet introuvable" description="Ce trajet n’existe pas dans les données disponibles." /> : <><AdminSectionHeader title={trip.route} description={`${trip.departureDate} à ${trip.departureTime} · ${trip.driverName}`} action={<div className="flex gap-2"><AdminStatusBadge status={trip.status} />{trip.moderationStatus !== "NORMAL" ? <AdminStatusBadge status={trip.moderationStatus} /> : null}</div>} />{success ? <p className="rounded-lg border border-green-200 bg-green-50 p-3 text-sm font-semibold text-green-700">Décision enregistrée.</p> : null}<div className="grid gap-6 xl:grid-cols-[1fr_380px]"><div className="space-y-6">
      <section className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm"><div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4"><Info label="Prix par place" value={`${new Intl.NumberFormat("fr-CI").format(trip.pricePerSeat)} FCFA`} /><Info label="Places" value={`${trip.availableSeats} disponibles / ${trip.totalSeats}`} /><Info label="Réservations" value={String(trip.reservationsCount)} /><Info label="Chat" value={chat?.status ?? "LOCKED"} /></div>{sourceTrip ? <div className="mt-5 border-t border-slate-100 pt-4"><h2 className="font-semibold text-ivogo-black">Véhicule</h2><p className="mt-2 text-sm text-slate-600">{sourceTrip.vehicle.brand} {sourceTrip.vehicle.model} · {sourceTrip.vehicle.color} · {sourceTrip.vehicle.plateNumber}</p></div> : null}</section>
      <section className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm"><div className="flex items-center justify-between gap-3"><h2 className="flex items-center gap-2 font-semibold text-ivogo-black"><Users className="size-5 text-ivogo-green" aria-hidden="true" />Passagers et QR</h2><span className="text-sm text-slate-500">{boarded.length} embarqué{boarded.length > 1 ? "s" : ""}</span></div><div className="mt-4 divide-y divide-slate-100">{passengers.length === 0 ? <p className="text-sm text-slate-500">Aucune réservation mock pour ce trajet.</p> : passengers.map((passenger) => <div key={passenger.bookingId} className="flex items-center justify-between gap-3 py-3 first:pt-0 last:pb-0"><div><p className="text-sm font-semibold text-slate-700">{passenger.firstName}</p><p className="mt-1 text-xs text-slate-500">{passenger.bookingId} · {passenger.seats} place{passenger.seats > 1 ? "s" : ""}</p></div><div className="flex items-center gap-2"><QrCode className="size-4 text-slate-400" aria-hidden="true" /><AdminStatusBadge status={passenger.bookingStatus} /></div></div>)}</div></section>
      <Related title="Signalements liés" Icon={Flag} empty="Aucun signalement lié.">{reports.map((report) => <Link key={report.id} href={`/admin/reports/${report.id}`} className="block rounded-lg bg-slate-50 p-3 text-sm font-semibold text-slate-700">{report.title}</Link>)}</Related>
      <Related title="Litiges liés" Icon={MessageSquareWarning} empty="Aucun litige lié.">{disputes.map((dispute) => <Link key={dispute.id} href={`/admin/disputes/${dispute.id}`} className="block rounded-lg bg-slate-50 p-3 text-sm font-semibold text-slate-700">{dispute.type.replaceAll("_", " ")} · {dispute.status.replaceAll("_", " ")}</Link>)}</Related>
    </div><div className="h-fit space-y-4 xl:sticky xl:top-6"><section className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm"><h2 className="font-semibold text-ivogo-black">Actions trajet</h2><div className="mt-4 space-y-2"><Label htmlFor="tripAdminNote">Note interne</Label><Textarea id="tripAdminNote" value={note} onChange={(event) => setNote(event.target.value)} className="min-h-24" placeholder="Motif de la vérification" /></div><div className="mt-4 grid gap-2"><Button type="button" onClick={() => moderate("UNDER_REVIEW")} className="bg-ivogo-orange text-ivogo-black hover:bg-orange-400"><ShieldAlert className="size-4" aria-hidden="true" />Marquer en examen</Button><Button type="button" variant="destructive" onClick={() => moderate("FLAGGED")}><Flag className="size-4" aria-hidden="true" />Signaler comme suspect</Button><Button type="button" variant="outline" onClick={() => moderate("NORMAL")}>Retirer le signal</Button></div></section><AdminWarningCard title="Règle d’embarquement">Après le premier scan QR, le trajet est considéré comme commencé. Le statut doit être vérifié côté serveur en production.</AdminWarningCard></div></div></>}</div></AdminShell>
  );
}

function Info({ label, value }: { label: string; value: string }) { return <div><p className="text-xs font-medium uppercase text-slate-400">{label}</p><p className="mt-1 text-sm font-semibold text-slate-700">{value}</p></div>; }
function Related({ title, Icon, empty, children }: { title: string; Icon: typeof Flag; empty: string; children: React.ReactNode }) { return <section className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm"><h2 className="flex items-center gap-2 font-semibold text-ivogo-black"><Icon className="size-5 text-ivogo-green" aria-hidden="true" />{title}</h2><div className="mt-3 grid gap-2">{Array.isArray(children) && children.length === 0 ? <p className="text-sm text-slate-500">{empty}</p> : children}</div></section>; }
