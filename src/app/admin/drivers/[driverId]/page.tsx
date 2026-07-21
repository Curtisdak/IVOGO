"use client";

import { ArrowLeft, Check, CircleUserRound, Mail, Phone } from "lucide-react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";

import { buttonVariants } from "@/components/ui/button";
import { AdminEmptyState } from "@/features/admin/components/admin-empty-state";
import { AdminSectionHeader } from "@/features/admin/components/admin-section-header";
import { AdminShell } from "@/features/admin/components/admin-shell";
import { DriverDocumentPreview } from "@/features/admin/components/driver-document-preview";
import { DriverVerificationDecisionCard } from "@/features/admin/components/driver-verification-decision-card";
import { decideDriverVerification } from "@/features/admin/lib/admin-actions";
import { readAdminDriverById } from "@/features/admin/lib/admin-storage";
import type { AdminDriverRecord } from "@/features/admin/types";
import { cn } from "@/lib/utils";

export default function AdminDriverDetailPage() {
  const { driverId } = useParams<{ driverId: string }>();
  const [driver, setDriver] = useState<AdminDriverRecord | null>(null);
  const [ready, setReady] = useState(false);
  const [success, setSuccess] = useState<string | null>(null);

  useEffect(() => {
    const timeoutId = window.setTimeout(() => {
      setDriver(readAdminDriverById(driverId));
      setReady(true);
    }, 0);
    return () => window.clearTimeout(timeoutId);
  }, [driverId]);

  function decide(status: "VERIFIED" | "REJECTED", note?: string) {
    decideDriverVerification({ driverId, status, note });
    setDriver(readAdminDriverById(driverId));
    setSuccess(status === "VERIFIED" ? "Conducteur approuvé." : "Conducteur rejeté.");
  }

  return (
    <AdminShell>
      <div className="space-y-6">
        <Link href="/admin/drivers" className={cn(buttonVariants({ variant: "ghost", size: "sm" }))}><ArrowLeft className="size-4" aria-hidden="true" />Retour aux conducteurs</Link>
        {!ready ? <p className="text-sm text-slate-500">Chargement du dossier...</p> : !driver ? (
          <AdminEmptyState title="Conducteur introuvable" description="Ce dossier conducteur n’existe pas dans les données de démonstration." />
        ) : (
          <>
            <AdminSectionHeader title={`${driver.firstName} ${driver.lastName}`} description="Dossier complet de vérification conducteur." />
            {success ? <p className="rounded-lg border border-green-200 bg-green-50 p-3 text-sm font-semibold text-green-700">{success}</p> : null}
            <div className="grid gap-6 xl:grid-cols-[1fr_380px]">
              <div className="space-y-6">
                <section className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
                  <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
                    <span className="flex size-20 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-slate-500"><CircleUserRound className="size-10" aria-hidden="true" /></span>
                    <div>
                      <h2 className="text-xl font-semibold text-ivogo-black">{driver.firstName} {driver.lastName}</h2>
                      <p className="mt-2 flex items-center gap-2 text-sm text-slate-500"><Phone className="size-4" aria-hidden="true" />{driver.phone}</p>
                      {driver.email ? <p className="mt-2 flex items-center gap-2 text-sm text-slate-500"><Mail className="size-4" aria-hidden="true" />{driver.email}</p> : null}
                    </div>
                  </div>
                </section>

                <section>
                  <h2 className="mb-3 font-semibold text-ivogo-black">Permis et véhicule</h2>
                  <div className="grid gap-3 md:grid-cols-3">
                    <DriverDocumentPreview title="Permis de conduire" fileLabel={`${driver.license.name} · ${driver.license.number}`} available={driver.license.hasPhoto} />
                    {driver.vehicle.photoNames.slice(0, 2).map((photo, index) => <DriverDocumentPreview key={photo} title={`Photo véhicule ${index + 1}`} fileLabel={photo} available />)}
                    {driver.vehicle.photoNames.length === 0 ? <DriverDocumentPreview title="Photos du véhicule" fileLabel="" available={false} /> : null}
                  </div>
                </section>

                <section className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
                  <h2 className="font-semibold text-ivogo-black">Informations véhicule</h2>
                  <dl className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    <Info label="Marque" value={driver.vehicle.brand} />
                    <Info label="Modèle" value={driver.vehicle.model} />
                    <Info label="Couleur" value={driver.vehicle.color} />
                    <Info label="Plaque" value={driver.vehicle.plateNumber} />
                    <Info label="Places" value={String(driver.vehicle.seats)} />
                    <Info label="Permis" value={driver.license.number} />
                  </dl>
                </section>

                <section className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
                  <h2 className="font-semibold text-ivogo-black">Checklist de vérification</h2>
                  <div className="mt-4 grid gap-3 sm:grid-cols-2">
                    <CheckItem label="Téléphone vérifié" complete={driver.checks.phoneVerified} />
                    <CheckItem label="Photo de profil" complete={driver.checks.profilePhoto} />
                    <CheckItem label="Permis téléversé" complete={driver.checks.licenseUploaded} />
                    <CheckItem label="Plaque renseignée" complete={driver.checks.plateProvided} />
                    <CheckItem label="Photos du véhicule" complete={driver.checks.vehiclePhotos} />
                  </div>
                </section>
              </div>
              <DriverVerificationDecisionCard status={driver.status} onApprove={(note) => decide("VERIFIED", note)} onReject={(reason) => decide("REJECTED", reason)} />
            </div>
          </>
        )}
      </div>
    </AdminShell>
  );
}

function Info({ label, value }: { label: string; value: string }) { return <div><dt className="text-xs font-medium uppercase text-slate-400">{label}</dt><dd className="mt-1 text-sm font-semibold text-slate-700">{value}</dd></div>; }

function CheckItem({ label, complete }: { label: string; complete: boolean }) { return <div className="flex items-center gap-2 text-sm text-slate-700"><span className={`flex size-6 items-center justify-center rounded-full ${complete ? "bg-green-50 text-ivogo-green" : "bg-red-50 text-red-600"}`}>{complete ? <Check className="size-4" aria-hidden="true" /> : "×"}</span>{label}</div>; }
