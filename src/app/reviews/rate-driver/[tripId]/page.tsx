import { RateDriverView } from "@/features/reviews/components/rate-driver-view";

type RateDriverPageProps = {
  params: Promise<{
    tripId: string;
  }>;
};

export default async function RateDriverPage({ params }: RateDriverPageProps) {
  const { tripId } = await params;

  return <RateDriverView tripId={tripId} />;
}
