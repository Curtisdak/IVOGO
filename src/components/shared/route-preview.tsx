import { MapPin } from "lucide-react";

type RoutePoint = {
  city: string;
  area: string;
  description: string;
};

type RoutePreviewProps = {
  departure: RoutePoint;
  arrival: RoutePoint;
};

export function RoutePreview({ departure, arrival }: RoutePreviewProps) {
  return (
    <div className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
      <div className="grid grid-cols-[24px_1fr] gap-x-4">
        <div className="flex flex-col items-center">
          <span className="flex size-7 items-center justify-center rounded-lg bg-ivogo-green text-white">
            <MapPin className="size-4" aria-hidden="true" />
          </span>
          <span className="h-16 w-px border-l border-dashed border-slate-300" />
          <span className="flex size-7 items-center justify-center rounded-lg bg-ivogo-orange text-ivogo-black">
            <MapPin className="size-4" aria-hidden="true" />
          </span>
        </div>
        <div className="space-y-5">
          <RouteText label="Depart" point={departure} />
          <RouteText label="Arrivee" point={arrival} />
        </div>
      </div>
      <p className="mt-4 rounded-lg bg-slate-50 p-3 text-sm text-slate-600">
        Carte disponible dans une prochaine etape.
      </p>
    </div>
  );
}

function RouteText({ label, point }: { label: string; point: RoutePoint }) {
  return (
    <div>
      <p className="text-xs font-semibold uppercase text-slate-400">{label}</p>
      <p className="mt-1 text-base font-semibold text-ivogo-black">
        {point.city}, {point.area}
      </p>
      <p className="mt-1 text-sm leading-5 text-slate-600">
        {point.description}
      </p>
    </div>
  );
}
