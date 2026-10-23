import type { TransparencyConfig } from "@/lib/site-config/types";

function getTodayIsoDate(): string {
  return new Date().toISOString().slice(0, 10);
}

function getTransparencyMoneySnapshot(
  transparency: Pick<TransparencyConfig, "summary" | "entries">,
): string {
  return JSON.stringify({
    summary: transparency.summary,
    entries: transparency.entries.map((entry) => ({
      date: entry.date,
      type: entry.type,
      amount: entry.amount,
      category: entry.category ?? null,
    })),
  });
}

export function hasTransparencyMoneyChanges(
  before: Pick<TransparencyConfig, "summary" | "entries">,
  after: Pick<TransparencyConfig, "summary" | "entries">,
): boolean {
  return (
    getTransparencyMoneySnapshot(before) !== getTransparencyMoneySnapshot(after)
  );
}

export function withAutoLastUpdateIfMoneyChanged(
  before: Pick<TransparencyConfig, "summary" | "entries">,
  after: TransparencyConfig,
): TransparencyConfig {
  if (!hasTransparencyMoneyChanges(before, after)) {
    return after;
  }

  return {
    ...after,
    lastUpdate: getTodayIsoDate(),
  };
}
