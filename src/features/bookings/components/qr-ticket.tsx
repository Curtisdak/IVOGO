"use client";

import QRCode from "react-qr-code";

type QrTicketProps = {
  qrToken: string;
};

export function QrTicket({ qrToken }: QrTicketProps) {
  return (
    <section className="rounded-lg border border-slate-200 bg-white p-5 text-center shadow-sm">
      <div className="mx-auto w-fit rounded-lg bg-white p-3 ring-1 ring-slate-200">
        <QRCode value={qrToken} size={180} />
      </div>
      <p className="mt-4 text-sm font-semibold text-ivogo-black">
        Présentez ce QR Code au conducteur au point de départ.
      </p>
      <p className="mt-2 text-sm leading-5 text-slate-500">
        Le conducteur scannera ce code pour confirmer votre embarquement.
      </p>
    </section>
  );
}
