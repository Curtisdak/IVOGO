"use client";

import { useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { ShieldCheck } from "lucide-react";

import { MobileHeader } from "@/components/layout/mobile-header";
import { MobileShell } from "@/components/layout/mobile-shell";
import { IvoGoLogo } from "@/components/shared/ivogo-logo";
import { MotionSection } from "@/components/shared/motion-section";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export default function OtpVerificationPage() {
  const router = useRouter();
  const inputRef = useRef<HTMLInputElement>(null);
  const [otp, setOtp] = useState("123456");

  function handleOtpChange(value: string) {
    setOtp(value.replace(/\D/g, "").slice(0, 6));
  }

  return (
    <MobileShell contentClassName="px-5 pb-8">
      <MobileHeader backHref="/auth/login" title="Verification" />

      <MotionSection className="pt-8">
        <IvoGoLogo />
        <p className="mt-8 text-sm font-semibold text-ivogo-orange">Code OTP</p>
        <h1 className="mt-2 text-3xl font-semibold leading-9 text-ivogo-black">
          Entrez le code de verification
        </h1>
        <p className="mt-3 text-sm leading-6 text-slate-600">
          Nous avons envoye un code a +225 07 12 34 56 78.
        </p>
      </MotionSection>

      <MotionSection delay={0.08} className="mt-8">
        <p className="mb-3 text-sm font-semibold text-ivogo-black">
          Code de verification
        </p>
        <button
          type="button"
          onClick={() => inputRef.current?.focus()}
          className="grid w-full grid-cols-6 gap-2"
          aria-label="Saisir le code de verification"
        >
          {Array.from({ length: 6 }).map((_, index) => (
            <span
              key={index}
              className={cn(
                "flex aspect-square items-center justify-center rounded-lg border bg-white text-2xl font-semibold shadow-sm",
                index === otp.length || (index === 0 && otp.length === 0)
                  ? "border-ivogo-orange"
                  : "border-slate-200"
              )}
            >
              {otp[index] ?? ""}
            </span>
          ))}
        </button>
        <input
          ref={inputRef}
          value={otp}
          onChange={(event) => handleOtpChange(event.target.value)}
          inputMode="numeric"
          autoComplete="one-time-code"
          className="sr-only"
          aria-label="Code de verification"
        />
      </MotionSection>

      <MotionSection delay={0.16} className="mt-6 rounded-lg border border-green-100 bg-green-50 p-4">
        <div className="flex gap-3">
          <ShieldCheck className="size-5 shrink-0 text-ivogo-green" aria-hidden="true" />
          <p className="text-sm leading-5 text-slate-700">
            Le code mock expire dans 02:45. Vous pourrez brancher Clerk Phone OTP plus tard.
          </p>
        </div>
      </MotionSection>

      <MotionSection delay={0.24} className="mt-8">
        <Button
          type="button"
          size="lg"
          onClick={() => router.push("/home")}
          className="h-12 w-full rounded-lg bg-ivogo-orange text-base font-semibold text-ivogo-black hover:bg-orange-400"
        >
          Verifier et continuer
        </Button>
      </MotionSection>
    </MobileShell>
  );
}
