const priceFormatter = new Intl.NumberFormat("es-CO", {
  style: "currency",
  currency: "COP",
  maximumFractionDigits: 0,
});

const percentFormatter = new Intl.NumberFormat("es-CO", {
  style: "percent",
  maximumFractionDigits: 1,
});

export function formatCop(amount: number): string {
  if (!Number.isFinite(amount)) {
    throw new Error("Amount must be a finite number");
  }
  return priceFormatter.format(amount);
}

export function formatPercent(ratio: number): string {
  if (!Number.isFinite(ratio)) {
    throw new Error("Ratio must be a finite number");
  }
  return percentFormatter.format(ratio);
}
