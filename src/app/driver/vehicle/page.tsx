import { MobileHeader } from "@/components/layout/mobile-header";
import { MobileShell } from "@/components/layout/mobile-shell";
import { MotionSection } from "@/components/shared/motion-section";
import { VehicleForm } from "@/features/vehicles/components/vehicle-form";

export default function DriverVehiclePage() {
  return (
    <MobileShell>
      <MobileHeader backHref="/driver/verification" title="Véhicule" />
      <div className="space-y-5 px-5 pb-8 pt-2">
        <MotionSection>
          <p className="text-sm font-semibold text-ivogo-orange">Véhicule</p>
          <h1 className="mt-2 text-3xl font-semibold leading-9 text-ivogo-black">
            Informations véhicule
          </h1>
          <p className="mt-3 text-sm leading-6 text-slate-500">
            Ces informations aideront les voyageurs à reconnaître votre voiture.
          </p>
        </MotionSection>
        <MotionSection delay={0.08}>
          <VehicleForm />
        </MotionSection>
      </div>
    </MobileShell>
  );
}
