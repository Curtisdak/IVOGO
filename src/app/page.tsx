import Link from "next/link";
import { CarFront, Leaf, ShieldCheck, Wallet } from "lucide-react";

import { MobileShell } from "@/components/layout/mobile-shell";
import { IvoGoLogo, IvoGoMark } from "@/components/shared/ivogo-logo";
import { MotionSection } from "@/components/shared/motion-section";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const benefits = [
  { label: "Economique", Icon: Wallet },
  { label: "Ecologique", Icon: Leaf },
  { label: "Securise", Icon: ShieldCheck },
];

export default function LandingPage() {
  return (
    <MobileShell
      className="bg-ivogo-black text-white"
      contentClassName="flex min-h-dvh flex-col px-5 py-8"
    >
      <MotionSection className="flex flex-1 flex-col">
        <div className="flex items-center justify-between">
          <IvoGoLogo />
          <div className="flex size-12 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-ivogo-orange">
            <CarFront className="size-6" aria-hidden="true" />
          </div>
        </div>

        <div className="mt-16">
          <div className="flex h-28 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.06]">
            <IvoGoMark priority className="h-24 w-18" />
          </div>
          <h1 className="mt-8 text-4xl font-semibold tracking-tight">IvoGo</h1>
          <p className="mt-3 text-lg leading-7 text-white/72">
            Covoiturage simple pour la Cote d&apos;Ivoire
          </p>
        </div>

        <div className="mt-8 grid gap-3">
          <Link
            href="/trips"
            className={cn(
              buttonVariants({ size: "lg" }),
              "h-12 w-full rounded-lg bg-ivogo-orange text-base font-semibold text-ivogo-black hover:bg-orange-400"
            )}
          >
            Trouver un trajet
          </Link>
          <Link
            href="/driver/trips/new"
            className={cn(
              buttonVariants({ variant: "outline", size: "lg" }),
              "h-12 w-full rounded-lg border-white/15 bg-white/10 text-base font-semibold text-white hover:bg-white/15 hover:text-white"
            )}
          >
            Publier un trajet
          </Link>
        </div>

        <section className="mt-auto pt-10">
          <div className="grid grid-cols-3 gap-3">
            {benefits.map(({ label, Icon }) => (
              <div
                key={label}
                className="rounded-lg border border-white/10 bg-white/[0.06] p-3 text-center"
              >
                <Icon className="mx-auto size-5 text-ivogo-orange" aria-hidden="true" />
                <p className="mt-2 text-xs font-semibold text-white/78">{label}</p>
              </div>
            ))}
          </div>
        </section>
      </MotionSection>
    </MobileShell>
  );
}
