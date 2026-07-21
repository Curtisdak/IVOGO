import { DriverTripManagementView } from "@/features/trips/components/driver-trip-management-view";

type DriverTripPageProps = {
  params: Promise<{
    tripId: string;
  }>;
};

export default async function DriverTripPage({ params }: DriverTripPageProps) {
  const { tripId } = await params;

  return <DriverTripManagementView tripId={tripId} />;
}
