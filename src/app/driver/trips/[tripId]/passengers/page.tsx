import { DriverPassengersView } from "@/features/trips/components/driver-passengers-view";

type DriverTripPassengersPageProps = {
  params: Promise<{
    tripId: string;
  }>;
};

export default async function DriverTripPassengersPage({
  params,
}: DriverTripPassengersPageProps) {
  const { tripId } = await params;

  return <DriverPassengersView tripId={tripId} />;
}
