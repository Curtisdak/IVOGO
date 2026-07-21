import { MobileHeader } from "@/components/layout/mobile-header";
import { MobileShell } from "@/components/layout/mobile-shell";
import { MotionSection } from "@/components/shared/motion-section";
import { LicenseUploadCard } from "@/features/drivers/components/license-upload-card";

export default function DriverLicensePage() {
  return (
    <MobileShell>
      <MobileHeader backHref="/driver/verification" title="Permis" />
      <div className="space-y-5 px-5 pb-8 pt-2">
        <MotionSection>
          <p className="text-sm font-semibold text-ivogo-orange">Document</p>
          <h1 className="mt-2 text-3xl font-semibold leading-9 text-ivogo-black">
            Permis de conduire
          </h1>
          <p className="mt-3 text-sm leading-6 text-slate-500">
            Prenez une photo claire de votre permis. L’IA pourra lire
            automatiquement certaines informations dans une prochaine étape.
          </p>
        </MotionSection>
        <MotionSection delay={0.08}>
          <LicenseUploadCard />
        </MotionSection>
      </div>
    </MobileShell>
  );
}
