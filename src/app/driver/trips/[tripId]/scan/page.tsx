import { DriverScanView } from "@/features/bookings/components/driver-scan-view";

type DriverTripScanPageProps = {
  params: Promise<{
    tripId: string;
  }>;
  searchParams: Promise<{
    bookingId?: string;
  }>;
};

export default async function DriverTripScanPage({
  params,
  searchParams,
}: DriverTripScanPageProps) {
  const [{ tripId }, { bookingId }] = await Promise.all([params, searchParams]);

  return <DriverScanView tripId={tripId} bookingId={bookingId} />;
}
