import { MobileHeader } from "@/components/layout/mobile-header";
import { MobileShell } from "@/components/layout/mobile-shell";
import { MotionSection } from "@/components/shared/motion-section";
import { PublishTripForm } from "@/features/trips/components/publish-trip-form";

export default function PublishDriverTripPage() {
  return (
    <MobileShell>
      <MobileHeader backHref="/driver/dashboard" title="Publier" />
      <div className="space-y-5 px-5 pb-8 pt-2">
        <MotionSection>
          <p className="text-sm font-semibold text-ivogo-orange">Trajet</p>
          <h1 className="mt-2 text-3xl font-semibold leading-9 text-ivogo-black">
            Publier un trajet
          </h1>
          <p className="mt-3 text-sm leading-6 text-slate-500">
            Ajoutez les informations nécessaires pour proposer vos places libres.
          </p>
        </MotionSection>
        <MotionSection delay={0.08}>
          <PublishTripForm />
        </MotionSection>
      </div>
    </MobileShell>
  );
}
