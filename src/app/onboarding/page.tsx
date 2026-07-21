import Link from "next/link";
import { Car, Leaf, Wallet } from "lucide-react";

import { MobileShell } from "@/components/layout/mobile-shell";
import { BenefitCard } from "@/components/shared/benefit-card";
import { IvoGoLogo } from "@/components/shared/ivogo-logo";
import { MotionSection } from "@/components/shared/motion-section";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const steps = [
  {
    title: "Voyagez moins cher",
    description:
      "Partagez les frais de route avec d’autres voyageurs sur les grands axes du pays.",
    Icon: Wallet,
    tone: "orange" as const,
  },
  {
    title: "Rentabilisez vos trajets",
    description:
      "Conducteurs, proposez vos places libres et gagnez un revenu complémentaire.",
    Icon: Car,
    tone: "green" as const,
  },
  {
    title: "Plus écologique",
    description:
      "Moins de voitures vides, moins de pollution et des trajets mieux remplis.",
    Icon: Leaf,
    tone: "green" as const,
  },
];

export default function OnboardingPage() {
  return (
    <MobileShell className="bg-ivogo-black text-white" contentClassName="px-5 py-6">
      <div className="flex min-h-dvh flex-col">
        <MotionSection className="pt-8">
          <IvoGoLogo priority className="scale-[0.95] origin-left" />
          <p className="mt-6 text-sm font-semibold text-ivogo-orange">IvoGo</p>
          <h1 className="mt-3 text-3xl font-semibold leading-9">
            Un seul compte pour voyager ou conduire.
          </h1>
          <p className="mt-3 text-sm leading-6 text-white/65">
            Une expérience simple pour réserver, publier et suivre vos trajets
            partout en Côte d’Ivoire.
          </p>
        </MotionSection>

        <div className="mt-8 grid gap-3">
          {steps.map((step, index) => (
            <MotionSection key={step.title} delay={0.08 * (index + 1)}>
              <BenefitCard
                title={step.title}
                description={step.description}
                Icon={step.Icon}
                tone={step.tone}
                className="bg-white/[0.07]"
              />
            </MotionSection>
          ))}
        </div>

        <MotionSection delay={0.32} className="mt-auto pt-8">
          <Link
            href="/auth/login"
            className={cn(
              buttonVariants({ size: "lg" }),
              "h-12 w-full rounded-lg bg-ivogo-orange text-base font-semibold text-ivogo-black hover:bg-orange-400"
            )}
          >
            Continuer
          </Link>
          <p className="mt-4 text-center text-sm text-white/58">
            Un seul compte pour voyager ou conduire.
          </p>
        </MotionSection>
      </div>
    </MobileShell>
  );
}
