import { DriverCompletedTripView } from "@/features/trips/components/driver-completed-trip-view";

type DriverTripCompletedPageProps = {
  params: Promise<{
    tripId: string;
  }>;
};

export default async function DriverTripCompletedPage({
  params,
}: DriverTripCompletedPageProps) {
  const { tripId } = await params;

  return <DriverCompletedTripView tripId={tripId} />;
}
