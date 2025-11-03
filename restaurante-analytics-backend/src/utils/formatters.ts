export function roundToDecimals(
  value: number | null | undefined,
  decimals = 2
): number {
  const n = typeof value === "number" ? value : 0;
  const factor = Math.pow(10, decimals);
  return Math.round(n * factor) / factor;
}
