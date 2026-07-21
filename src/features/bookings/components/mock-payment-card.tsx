"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { CreditCard, Lock, Smartphone, WalletCards } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  calculateReservationFeeTotal,
  calculateTripAmountPaidToDriver,
  formatFCFA,
} from "@/features/bookings/lib/fees";
import {
  createMockBooking,
  saveMockBooking,
} from "@/features/bookings/lib/mock-booking";
import { getCreditBalance } from "@/features/credits/lib/credit-calculations";
import {
  addCreditUsedReservationTransaction,
  readCreditTransactions,
} from "@/features/credits/lib/credit-storage";
import { cn } from "@/lib/utils";

const paymentMethods = [
  {
    id: "cinetpay",
    title: "CinetPay",
    subtitle: "Carte bancaire et Mobile Money",
    Icon: CreditCard,
  },
  {
    id: "orange",
    title: "Orange Money",
    subtitle: "Paiement mobile",
    Icon: Smartphone,
  },
  {
    id: "wave",
    title: "Wave",
    subtitle: "Paiement mobile rapide",
    Icon: WalletCards,
  },
];

type MockPaymentCardProps = {
  tripId: string;
  seats: number;
  pricePerSeat: number;
  requestedCreditUsed?: number;
  routeLabel: string;
};

export function MockPaymentCard({
  tripId,
  seats,
  pricePerSeat,
  requestedCreditUsed = 0,
  routeLabel,
}: MockPaymentCardProps) {
  const router = useRouter();
  const [selectedMethod, setSelectedMethod] = useState(paymentMethods[0].id);
  const [availableCredit, setAvailableCredit] = useState(0);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const timeoutId = window.setTimeout(() => {
      setAvailableCredit(getCreditBalance(readCreditTransactions()));
      setReady(true);
    }, 0);

    return () => window.clearTimeout(timeoutId);
  }, []);

  const reservationFeeTotal = calculateReservationFeeTotal({
    pricePerSeat,
    seats,
  });
  const tripAmountToPayDriver = calculateTripAmountPaidToDriver({
    pricePerSeat,
    seats,
  });
  const creditUsed = Math.min(
    Math.max(0, requestedCreditUsed),
    availableCredit,
    reservationFeeTotal
  );
  const amountToPayNow = Math.max(0, reservationFeeTotal - creditUsed);

  function simulatePaymentSuccess() {
    const booking = createMockBooking({
      tripId,
      seats,
      reservationFeeTotal,
      tripAmountToPayDriver,
    });

    saveMockBooking(booking);
    addCreditUsedReservationTransaction({
      amount: creditUsed,
      bookingId: booking.id,
      tripId,
      routeLabel,
    });
    router.push(
      `/trips/${tripId}/reserve/success?seats=${seats}&bookingId=${booking.id}&creditUsed=${creditUsed}`
    );
  }

  return (
    <section className="space-y-5">
      <section className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
        <h2 className="text-lg font-semibold text-ivogo-black">
          Paiement de reservation
        </h2>
        <div className="mt-4 grid gap-3">
          <PaymentRow
            label="Prix du trajet a payer au conducteur"
            value={formatFCFA(tripAmountToPayDriver)}
          />
          <PaymentRow
            label="Frais de reservation IvoGo"
            value={formatFCFA(reservationFeeTotal)}
          />
          {creditUsed > 0 ? (
            <PaymentRow
              label="Credit IvoGo utilise"
              value={`-${formatFCFA(creditUsed)}`}
            />
          ) : null}
          <div className="h-px bg-slate-100" />
          <PaymentRow
            label="A payer maintenant"
            value={formatFCFA(amountToPayNow)}
            strong
          />
        </div>
      </section>

      {amountToPayNow > 0 ? (
        <section className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
          <h2 className="text-lg font-semibold text-ivogo-black">
            Moyen de paiement
          </h2>
          <div className="mt-4 grid gap-3">
            {paymentMethods.map(({ id, title, subtitle, Icon }) => {
              const active = selectedMethod === id;

              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => setSelectedMethod(id)}
                  className={cn(
                    "flex w-full items-center gap-3 rounded-lg border p-3 text-left transition",
                    active
                      ? "border-ivogo-orange bg-orange-50"
                      : "border-slate-200 bg-white hover:bg-slate-50"
                  )}
                >
                  <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-slate-600">
                    <Icon className="size-5" aria-hidden="true" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="font-semibold text-ivogo-black">{title}</p>
                    <p className="mt-1 text-sm text-slate-500">{subtitle}</p>
                  </div>
                  <span
                    className={cn(
                      "size-4 rounded-full border",
                      active
                        ? "border-ivogo-orange bg-ivogo-orange"
                        : "border-slate-300"
                    )}
                    aria-hidden="true"
                  />
                </button>
              );
            })}
          </div>
        </section>
      ) : (
        <section className="rounded-lg border border-green-100 bg-green-50 p-4 text-sm font-medium text-slate-700">
          Votre Credit IvoGo couvre totalement les frais de reservation.
        </section>
      )}

      <section className="rounded-lg border border-orange-100 bg-orange-50 p-4">
        <div className="flex gap-3">
          <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-ivogo-orange text-ivogo-black">
            <Lock className="size-5" aria-hidden="true" />
          </div>
          <div className="space-y-1 text-sm leading-5 text-slate-700">
            <p className="font-semibold text-ivogo-black">Paiement mock securise</p>
            <p>
              Le voyageur paie seulement les frais de reservation. Le prix du
              trajet reste a payer directement au conducteur au depart.
            </p>
          </div>
        </div>
      </section>

      <Button
        type="button"
        onClick={simulatePaymentSuccess}
        disabled={!ready}
        size="lg"
        className="h-12 w-full rounded-lg bg-ivogo-orange text-base font-semibold text-ivogo-black hover:bg-orange-400"
      >
        {amountToPayNow > 0
          ? `Payer ${formatFCFA(amountToPayNow)}`
          : "Confirmer la reservation"}
      </Button>
    </section>
  );
}

function PaymentRow({
  label,
  value,
  strong = false,
}: {
  label: string;
  value: string;
  strong?: boolean;
}) {
  return (
    <div className="flex items-center justify-between gap-4">
      <span className={strong ? "font-semibold text-ivogo-black" : "text-sm text-slate-500"}>
        {label}
      </span>
      <span
        className={
          strong
            ? "text-right text-xl font-semibold text-ivogo-orange"
            : "text-right text-sm font-semibold text-ivogo-black"
        }
      >
        {value}
      </span>
    </div>
  );
}
