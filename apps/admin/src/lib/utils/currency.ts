/**
 * Format currency amount
 */
export function formatCurrency(amount: number | string): string {
  const numAmount = typeof amount === "string" ? parseFloat(amount) : amount;
  return `€ ${numAmount.toFixed(2)}`;
}
