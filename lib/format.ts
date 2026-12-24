export function formatPrice(amount: number): string {
  return `रू${amount.toLocaleString('en-US')}`
}
