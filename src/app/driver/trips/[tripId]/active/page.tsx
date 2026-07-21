import { DriverActiveTripView } from "@/features/trips/components/driver-active-trip-view";

type DriverTripActivePageProps = {
  params: Promise<{
    tripId: string;
  }>;
};

export default async function DriverTripActivePage({
  params,
}: DriverTripActivePageProps) {
  const { tripId } = await params;

  return <DriverActiveTripView tripId={tripId} />;
}
