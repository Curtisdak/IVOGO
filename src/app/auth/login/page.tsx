"use client";

import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { Lock, Phone } from "lucide-react";

import { MobileHeader } from "@/components/layout/mobile-header";
import { MobileShell } from "@/components/layout/mobile-shell";
import { IvoGoLogo } from "@/components/shared/ivogo-logo";
import { MotionSection } from "@/components/shared/motion-section";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

const phoneSchema = z.object({
  phone: z
    .string()
    .trim()
    .min(1, "Le numero de telephone est requis.")
    .min(8, "Entrez un numero ivoirien valide."),
});

type PhoneFormValues = z.infer<typeof phoneSchema>;

export default function PhoneLoginPage() {
  const router = useRouter();
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<PhoneFormValues>({
    defaultValues: {
      phone: "07 12 34 56 78",
    },
  });

  function onSubmit(values: PhoneFormValues) {
    const result = phoneSchema.safeParse(values);

    if (!result.success) {
      const issue = result.error.issues[0];
      setError("phone", {
        type: "manual",
        message: issue?.message ?? "Numero invalide.",
      });
      return;
    }

    router.push("/auth/verify");
  }

  return (
    <MobileShell contentClassName="px-5 pb-8">
      <MobileHeader backHref="/" title="Connexion" />

      <MotionSection className="pt-8">
        <IvoGoLogo />
        <p className="mt-8 text-sm font-semibold text-ivogo-orange">Telephone</p>
        <h1 className="mt-2 text-3xl font-semibold leading-9 text-ivogo-black">
          Verifiez votre numero
        </h1>
        <p className="mt-3 text-sm leading-6 text-slate-600">
          Entrez votre numero ivoirien. Le code OTP est simule pour ce prototype.
        </p>
      </MotionSection>

      <MotionSection delay={0.08}>
        <form onSubmit={handleSubmit(onSubmit)} className="mt-8 space-y-5">
          <div className="space-y-2">
            <Label htmlFor="phone">Numero de telephone</Label>
            <div className="relative">
              <Phone
                className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-slate-400"
                aria-hidden="true"
              />
              <Input
                id="phone"
                type="tel"
                inputMode="tel"
                aria-invalid={Boolean(errors.phone)}
                className="h-12 pl-10"
                {...register("phone")}
              />
            </div>
            {errors.phone ? (
              <p className="text-sm text-red-600">{errors.phone.message}</p>
            ) : null}
          </div>

          <section className="rounded-lg border border-orange-100 bg-orange-50 p-4">
            <div className="flex gap-3">
              <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-ivogo-orange text-ivogo-black">
                <Lock className="size-5" aria-hidden="true" />
              </div>
              <div>
                <p className="font-semibold text-ivogo-black">
                  Vos informations restent privees.
                </p>
                <p className="mt-1 text-sm leading-5 text-slate-600">
                  IvoGo ne partage pas votre numero avec les autres utilisateurs.
                </p>
              </div>
            </div>
          </section>

          <Button
            type="submit"
            size="lg"
            disabled={isSubmitting}
            className="h-12 w-full rounded-lg bg-ivogo-orange text-base font-semibold text-ivogo-black hover:bg-orange-400"
          >
            Envoyer le code
          </Button>
        </form>
      </MotionSection>
    </MobileShell>
  );
}
