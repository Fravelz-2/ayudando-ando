import { describe, expect, it } from "vitest";

import type { TransparencyConfig } from "@/lib/site-config/types";
import {
  hasTransparencyMoneyChanges,
  withAutoLastUpdateIfMoneyChanged,
} from "@/lib/transparency/auto-last-update";

const baseTransparency: TransparencyConfig = {
  lastUpdate: "2026-01-01",
  nextUpdate: null,
  summary: {
    totalRecaudado: 100_000,
    gastadoAyudasCalle: 40_000,
    dineroRestanteGuardado: 10_000,
  },
  entries: [
    {
      date: "2026-07-28",
      type: "entrada",
      amount: 100_000,
      platform: "Nequi",
      note: "Donación",
    },
  ],
};

describe("auto last update", () => {
  it("detects summary changes", () => {
    const next = {
      ...baseTransparency,
      summary: { ...baseTransparency.summary, totalRecaudado: 200_000 },
    };

    expect(hasTransparencyMoneyChanges(baseTransparency, next)).toBe(true);
  });

  it("ignores note-only changes", () => {
    const next = {
      ...baseTransparency,
      entries: [{ ...baseTransparency.entries[0]!, note: "Otra nota" }],
    };

    expect(hasTransparencyMoneyChanges(baseTransparency, next)).toBe(false);
  });

  it("sets lastUpdate to today when money changes", () => {
    const next = withAutoLastUpdateIfMoneyChanged(baseTransparency, {
      ...baseTransparency,
      summary: {
        ...baseTransparency.summary,
        dineroRestanteGuardado: 20_000,
      },
    });

    expect(next.lastUpdate).toBe(new Date().toISOString().slice(0, 10));
  });

  it("keeps lastUpdate when money is unchanged", () => {
    const next = withAutoLastUpdateIfMoneyChanged(baseTransparency, {
      ...baseTransparency,
      nextUpdate: "2026-08-01",
    });

    expect(next.lastUpdate).toBe("2026-01-01");
  });
});
