import { DriverTripCancellationView } from "@/features/disputes/components/driver-trip-cancellation-view";

type DriverTripCancellationPageProps = {
  params: Promise<{ tripId: string }>;
};

export default async function DriverTripCancellationPage({
  params,
}: DriverTripCancellationPageProps) {
  const { tripId } = await params;
  return <DriverTripCancellationView tripId={tripId} />;
}
