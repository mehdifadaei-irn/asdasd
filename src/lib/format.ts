const numberFormatter = new Intl.NumberFormat("fa-IR");

export function formatNumber(value: number | undefined) {
  if (value === undefined) return "—";
  return numberFormatter.format(value);
}
