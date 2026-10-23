import { describe, expect, it } from "vitest";

import {
  calculateTransparencySummary,
  sortEntriesByDateDesc,
} from "@/lib/transparency/calculate-summary";
import type { TransparencyEntry } from "@/lib/transparency/types";

const sampleEntries: TransparencyEntry[] = [
  {
    date: "2026-07-28",
    type: "entrada",
    amount: 200_000,
    platform: "Nequi",
    note: "Donación anónima",
  },
  {
    date: "2026-07-27",
    type: "salida",
    amount: 120_000,
    platform: "Efectivo",
    note: "Kit dignidad video 1",
    category: "ayuda-calle",
  },
  {
    date: "2026-07-26",
    type: "salida",
    amount: 30_000,
    platform: "Nequi",
    note: "Edición video",
    category: "produccion",
  },
];

describe("calculateTransparencySummary", () => {
  it("sums entradas and categorizes salidas", () => {
    const summary = calculateTransparencySummary(sampleEntries);

    expect(summary.totalRecaudado).toBe(200_000);
    expect(summary.gastadoAyudasCalle).toBe(120_000);
    expect(summary.otrosGastos).toBe(30_000);
    expect(summary.totalSalidas).toBe(150_000);
    expect(summary.saldo).toBe(50_000);
    expect(summary.porcentajeAyudasSobreRecaudo).toBeCloseTo(0.6);
  });

  it("returns null percentage when there are no entradas", () => {
    const summary = calculateTransparencySummary([
      {
        date: "2026-07-28",
        type: "salida",
        amount: 10_000,
        platform: "Nequi",
        note: "Prueba",
        category: "otro",
      },
    ]);

    expect(summary.porcentajeAyudasSobreRecaudo).toBeNull();
  });
});

describe("sortEntriesByDateDesc", () => {
  it("sorts newest dates first without mutating input", () => {
    const sorted = sortEntriesByDateDesc(sampleEntries);

    expect(sorted.map((entry) => entry.date)).toEqual([
      "2026-07-28",
      "2026-07-27",
      "2026-07-26",
    ]);
    expect(sampleEntries[0]?.date).toBe("2026-07-28");
  });
});
