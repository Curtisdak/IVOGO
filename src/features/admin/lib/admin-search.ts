export function matchesAdminSearch(search: string, values: unknown[]) {
  const query = normalize(search);
  if (!query) return true;

  return values.some((value) => normalize(String(value ?? "")).includes(query));
}

function normalize(value: string) {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLocaleLowerCase("fr")
    .trim();
}
