export function parseSeatCount(
  value: string | string[] | undefined,
  availableSeats: number
): number {
  const rawValue = Array.isArray(value) ? value[0] : value;
  const parsedValue = Number.parseInt(rawValue ?? "1", 10);

  if (!Number.isFinite(parsedValue)) {
    return 1;
  }

  return Math.min(Math.max(parsedValue, 1), availableSeats);
}

export function parseBookingId(value: string | string[] | undefined): string {
  const rawValue = Array.isArray(value) ? value[0] : value;
  const safeValue = rawValue?.replace(/[^A-Z0-9-]/gi, "").slice(0, 48);

  return safeValue || "IVG-DEMO";
}
