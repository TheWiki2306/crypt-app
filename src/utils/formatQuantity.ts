
export function formatQuantity(
  value: number,
  decimals: number = 8
): string {
  return value.toFixed(decimals).replace(/\.?0+$/, '');
}
