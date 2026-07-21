import { EmptyState } from "@/components/shared/empty-state";
import { TripCard } from "@/components/shared/trip-card";
import { formatPrice, type MockTrip } from "@/features/trips/mock-trips";

type TripResultsListProps = {
  trips: MockTrip[];
};

export function TripResultsList({ trips }: TripResultsListProps) {
  if (trips.length === 0) {
    return (
      <EmptyState
        title="Aucun trajet trouvé"
        description="Essayez une autre ville, une autre date ou moins de passagers."
      />
    );
  }

  return (
    <div className="grid gap-4">
      {trips.map((trip) => (
        <TripCard
          key={trip.id}
          href={`/trips/${trip.id}`}
          from={trip.fromCity}
          to={trip.toCity}
          departureArea={trip.departureArea}
          arrivalArea={trip.arrivalArea}
          departureDescription={trip.departureDescription}
          arrivalDescription={trip.arrivalDescription}
          departureTime={trip.departureTime}
          arrivalTime={trip.arrivalTime}
          duration={trip.estimatedDuration}
          dateTime={`${trip.departureDate} · ${trip.departureTime}`}
          price={formatPrice(trip.pricePerSeat)}
          seats={`${trip.availableSeats} places`}
          availableSeats={trip.availableSeats}
          totalSeats={trip.totalSeats}
          driverName={trip.driver.firstName}
          driverLastInitial={trip.driver.lastInitial}
          driverRating={trip.driver.rating}
          completedTrips={trip.driver.completedTrips}
          isVerified={trip.driver.isVerified}
          vehicleLabel={`${trip.vehicle.color} ${trip.vehicle.model}`}
          perks={trip.perks}
        />
      ))}
    </div>
  );
}
