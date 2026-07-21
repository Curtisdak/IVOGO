import { RatePassengersView } from "@/features/reviews/components/rate-passengers-view";

type RatePassengersPageProps = {
  params: Promise<{
    tripId: string;
  }>;
};

export default async function RatePassengersPage({
  params,
}: RatePassengersPageProps) {
  const { tripId } = await params;

  return <RatePassengersView tripId={tripId} />;
}
