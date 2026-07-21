import { DriverCancellationConfirmationView } from "@/features/disputes/components/driver-cancellation-confirmation-view";

type DriverCancellationConfirmationPageProps = {
  params: Promise<{ tripId: string }>;
};

export default async function DriverCancellationConfirmationPage({
  params,
}: DriverCancellationConfirmationPageProps) {
  const { tripId } = await params;
  return <DriverCancellationConfirmationView tripId={tripId} />;
}
