import type { TransparencySummaryStats } from "@/lib/site-config/types";

import type { TransparencyEntry, TransparencySummary } from "./types";

function sumAmounts(entries: TransparencyEntry[]): number {
  return entries.reduce((total, entry) => total + entry.amount, 0);
}

export function getTransparencySummary(
  summary: TransparencySummaryStats,
): TransparencySummary {
  const totalSalidas = summary.gastadoAyudasCalle;

  return {
    totalRecaudado: summary.totalRecaudado,
    gastadoAyudasCalle: summary.gastadoAyudasCalle,
    dineroRestanteGuardado: summary.dineroRestanteGuardado,
    otrosGastos: 0,
    totalSalidas,
    saldo: summary.totalRecaudado - totalSalidas,
    porcentajeAyudasSobreRecaudo:
      summary.totalRecaudado > 0
        ? summary.gastadoAyudasCalle / summary.totalRecaudado
        : null,
  };
}

export function calculateTransparencySummary(
  entries: TransparencyEntry[],
): TransparencySummary {
  const entradas = entries.filter((entry) => entry.type === "entrada");
  const salidas = entries.filter((entry) => entry.type === "salida");

  const totalRecaudado = sumAmounts(entradas);
  const gastadoAyudasCalle = sumAmounts(
    salidas.filter((entry) => entry.category === "ayuda-calle"),
  );
  const otrosGastos = sumAmounts(
    salidas.filter((entry) => entry.category !== "ayuda-calle"),
  );
  const totalSalidas = sumAmounts(salidas);
  const saldo = totalRecaudado - totalSalidas;

  return {
    totalRecaudado,
    gastadoAyudasCalle,
    dineroRestanteGuardado: 0,
    otrosGastos,
    totalSalidas,
    saldo,
    porcentajeAyudasSobreRecaudo:
      totalRecaudado > 0 ? gastadoAyudasCalle / totalRecaudado : null,
  };
}

export function sortEntriesByDateDesc(
  entries: TransparencyEntry[],
): TransparencyEntry[] {
  return entries.toSorted((a, b) => b.date.localeCompare(a.date));
}
