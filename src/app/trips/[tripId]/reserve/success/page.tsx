import Link from "next/link";
import { CheckCircle2, MessageCircle, Mic, Users } from "lucide-react";
import { notFound } from "next/navigation";
import type { ComponentType } from "react";

import { MobileShell } from "@/components/layout/mobile-shell";
import { MotionSection } from "@/components/shared/motion-section";
import { buttonVariants } from "@/components/ui/button";
import { QrTicket } from "@/features/bookings/components/qr-ticket";
import { ReservationStatusBadge } from "@/features/bookings/components/reservation-status-badge";
import {
  calculateReservationFeeTotal,
  formatFCFA,
} from "@/features/bookings/lib/fees";
import {
  parseBookingId,
  parseSeatCount,
} from "@/features/bookings/lib/reservation-params";
import { parseCreditUsedParam } from "@/features/credits/lib/credit-calculations";
import { findTripById } from "@/features/trips/mock-trips";
import { cn } from "@/lib/utils";

type ReservationSuccessPageProps = {
  params: Promise<{
    tripId: string;
  }>;
  searchParams: Promise<{
    seats?: string | string[];
    bookingId?: string | string[];
    creditUsed?: string | string[];
  }>;
};

export default async function ReservationSuccessPage({
  params,
  searchParams,
}: ReservationSuccessPageProps) {
  const { tripId } = await params;
  const trip = findTripById(tripId);

  if (!trip) {
    notFound();
  }

  const resolvedSearchParams = await searchParams;
  const seats = parseSeatCount(resolvedSearchParams.seats, trip.availableSeats);
  const bookingId = parseBookingId(resolvedSearchParams.bookingId);
  const reservationFeeTotal = calculateReservationFeeTotal({
    pricePerSeat: trip.pricePerSeat,
    seats,
  });
  const creditUsed = Math.min(
    parseCreditUsedParam(resolvedSearchParams.creditUsed),
    reservationFeeTotal
  );
  const amountPaidNow = Math.max(0, reservationFeeTotal - creditUsed);
  const qrToken = `ivogo:booking:${bookingId}`;

  return (
    <MobileShell>
      <div className="space-y-5 px-5 pb-8 pt-8">
        <MotionSection className="text-center">
          <div className="mx-auto flex size-16 items-center justify-center rounded-lg bg-green-50 text-ivogo-green">
            <CheckCircle2 className="size-9" aria-hidden="true" />
          </div>
          <h1 className="mt-5 text-3xl font-semibold leading-9 text-ivogo-black">
            Réservation confirmée
          </h1>
          <div className="mt-3">
            <ReservationStatusBadge status="CONFIRMED" />
          </div>
        </MotionSection>

        <MotionSection delay={0.08}>
          <section className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
            <div className="grid gap-3 text-sm">
              <InfoRow label="Trajet" value={`${trip.fromCity} → ${trip.toCity}`} />
              <InfoRow label="Conducteur" value={trip.driver.firstName} />
              <InfoRow label="Places" value={`${seats}`} />
              {creditUsed > 0 ? (
                <InfoRow
                  label="Crédit IvoGo utilisé"
                  value={formatFCFA(creditUsed)}
                />
              ) : null}
              <InfoRow
                label="Payé maintenant"
                value={formatFCFA(amountPaidNow)}
              />
              <InfoRow
                label="Départ"
                value={`${trip.departureDate} à ${trip.departureTime}`}
              />
              <InfoRow label="Réservation" value={bookingId} />
            </div>
          </section>
        </MotionSection>

        <MotionSection delay={0.16}>
          <QrTicket qrToken={qrToken} />
        </MotionSection>

        <MotionSection delay={0.24}>
          <section className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
            <p className="text-sm font-semibold text-ivogo-black">
              Après réservation
            </p>
            <div className="mt-3 grid gap-2">
              <UnlockedFeature Icon={Users} label="Chat de groupe débloqué" />
              <UnlockedFeature
                Icon={MessageCircle}
                label="Messages texte disponibles"
              />
              <UnlockedFeature
                Icon={Mic}
                label="Messages vocaux disponibles jusqu'à 1 minute"
              />
            </div>
            <p className="mt-4 text-sm leading-5 text-slate-600">
              {creditUsed > 0 && amountPaidNow === 0
                ? "Réservation confirmée grâce à votre Crédit IvoGo."
                : "Votre réservation est confirmée."}
            </p>
            <p className="mt-2 text-sm leading-5 text-slate-600">
              Le prix du trajet sera payé directement au conducteur au point de
              départ.
            </p>
            <p className="mt-2 text-sm leading-5 text-slate-600">
              Après le trajet, vous pourrez noter le conducteur.
            </p>
          </section>
        </MotionSection>

        <MotionSection delay={0.32}>
          <p className="rounded-lg bg-slate-100 p-3 text-xs leading-5 text-slate-500">
            Dans la vraie version, ce QR Code sera vérifié par le serveur et ne
            pourra pas être réutilisé après scan.
          </p>
        </MotionSection>

        <MotionSection delay={0.4} className="grid gap-2">
          <Link
            href={`/messages/${trip.id}`}
            className={cn(
              buttonVariants({ size: "lg" }),
              "h-12 w-full rounded-lg bg-ivogo-green text-base font-semibold text-white hover:bg-green-600"
            )}
          >
            <MessageCircle className="size-5" aria-hidden="true" />
            Ouvrir le chat du trajet
          </Link>
          <Link
            href="/home"
            className={cn(
              buttonVariants({ size: "lg" }),
              "h-12 w-full rounded-lg bg-ivogo-orange text-base font-semibold text-ivogo-black hover:bg-orange-400"
            )}
          >
            Retour à l&apos;accueil
          </Link>
        </MotionSection>
      </div>
    </MobileShell>
  );
}

function InfoRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between gap-4">
      <span className="text-slate-500">{label}</span>
      <span className="text-right font-semibold text-ivogo-black">{value}</span>
    </div>
  );
}

function UnlockedFeature({
  Icon,
  label,
}: {
  Icon: ComponentType<{ className?: string; "aria-hidden"?: boolean }>;
  label: string;
}) {
  return (
    <div className="flex items-center gap-3 rounded-lg bg-green-50 p-3 text-ivogo-green">
      <Icon className="size-4" aria-hidden={true} />
      <span className="text-sm font-semibold">{label}</span>
    </div>
  );
}
