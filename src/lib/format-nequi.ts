export function formatNequiNumber(number: string): string {
  const digits = number.replace(/\D/g, "");
  if (digits.length !== 10) {
    return number;
  }
  return `${digits.slice(0, 3)} ${digits.slice(3, 6)} ${digits.slice(6)}`;
}
