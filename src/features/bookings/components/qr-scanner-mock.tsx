"use client";

import { QrCode } from "lucide-react";
import { useMemo, useState } from "react";

import { BoardingResultCard } from "@/features/bookings/components/boarding-result-card";
import {
  validateMockQrToken,
  type MockQrValidationResult,
} from "@/features/bookings/lib/mock-qr-validation";
import {
  findMockPassengerByBookingId,
  getMockPassengersForTrip,
} from "@/features/bookings/mock-passengers";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

type QrScannerMockProps = {
  tripId: string;
  bookingId?: string;
};

export function QrScannerMock({ tripId, bookingId }: QrScannerMockProps) {
  const initialToken = useMemo(() => {
    if (!bookingId) {
      return "";
    }

    return findMockPassengerByBookingId(tripId, bookingId)?.qrToken ?? "";
  }, [bookingId, tripId]);
  const [token, setToken] = useState(initialToken);
  const [result, setResult] = useState<MockQrValidationResult | null>(null);
  const passengers = getMockPassengersForTrip(tripId);

  function simulateScan() {
    setResult(
      validateMockQrToken({
        tripId,
        token,
      })
    );
  }

  return (
    <div className="space-y-4">
      <section className="rounded-lg bg-ivogo-black p-5 text-white">
        <div className="flex h-48 items-center justify-center rounded-lg border border-dashed border-white/30">
          <div className="text-center">
            <QrCode className="mx-auto size-12 text-ivogo-orange" />
            <p className="mt-4 text-sm text-white/72">
              Scanner caméra disponible dans une prochaine étape.
            </p>
          </div>
        </div>
      </section>

      <section className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
        <Label htmlFor="qrToken">Token QR</Label>
        <Input
          id="qrToken"
          value={token}
          onChange={(event) => setToken(event.target.value)}
          placeholder="ivogo:booking:BOOKING_001"
          className="mt-2 h-11"
        />
        {passengers.length > 0 ? (
          <p className="mt-2 text-xs leading-5 text-slate-500">
            Démo : utilisez un token comme {passengers[0].qrToken}.
          </p>
        ) : null}
        <Button
          type="button"
          onClick={simulateScan}
          className="mt-4 h-12 w-full bg-ivogo-orange text-base font-semibold text-ivogo-black hover:bg-orange-400"
        >
          Simuler le scan
        </Button>
      </section>

      {result ? <BoardingResultCard result={result} tripId={tripId} /> : null}

      <section className="rounded-lg bg-slate-100 p-3 text-sm leading-5 text-slate-600">
        En production, chaque scan sera vérifié par le serveur. Un QR Code déjà
        utilisé ne pourra pas être réutilisé.
      </section>
    </div>
  );
}
