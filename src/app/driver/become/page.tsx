import Link from "next/link";

import { MobileShell } from "@/components/layout/mobile-shell";
import { IvoGoLogo } from "@/components/shared/ivogo-logo";
import { MotionSection } from "@/components/shared/motion-section";
import { buttonVariants } from "@/components/ui/button";
import { DriverBenefits } from "@/features/drivers/components/driver-benefits";
import { cn } from "@/lib/utils";

export default function BecomeDriverPage() {
  return (
    <MobileShell className="bg-ivogo-black text-white" contentClassName="px-5 py-6">
      <div className="flex min-h-dvh flex-col">
        <MotionSection className="pt-8">
          <IvoGoLogo priority className="scale-[0.95] origin-left" />
          <p className="mt-6 text-sm font-semibold text-ivogo-orange">
            Conducteurs
          </p>
          <h1 className="mt-3 text-3xl font-semibold leading-9">
            Devenez conducteur IvoGo
          </h1>
          <p className="mt-3 text-sm leading-6 text-white/68">
            Rentabilisez vos trajets et aidez d’autres voyageurs à se déplacer
            moins cher.
          </p>
        </MotionSection>

        <MotionSection delay={0.1} className="mt-8">
          <DriverBenefits />
        </MotionSection>

        <MotionSection
          delay={0.2}
          className="mt-6 rounded-lg border border-white/10 bg-white/[0.06] p-4"
        >
          <p className="text-sm leading-6 text-white/72">
            Le voyageur paie sa réservation sur IvoGo. Le prix du trajet vous
            est payé directement au point de départ.
          </p>
        </MotionSection>

        <MotionSection delay={0.3} className="mt-auto pt-8">
          <Link
            href="/driver/verification"
            className={cn(
              buttonVariants({ size: "lg" }),
              "h-12 w-full rounded-lg bg-ivogo-orange text-base font-semibold text-ivogo-black hover:bg-orange-400"
            )}
          >
            Commencer la vérification
          </Link>
        </MotionSection>
      </div>
    </MobileShell>
  );
}
