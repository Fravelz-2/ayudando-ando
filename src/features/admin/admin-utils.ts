import type { TransparencyEntry } from "@/lib/transparency/types";

export const entryCategories = [
  { value: "", label: "Sin categoría" },
  { value: "ayuda-calle", label: "Ayuda en calle" },
  { value: "personal", label: "Uso personal" },
  { value: "produccion", label: "Producción" },
  { value: "ads", label: "Ads" },
  { value: "otro", label: "Otro" },
] as const;

export function emptyEntry(): TransparencyEntry {
  return {
    date: new Date().toISOString().slice(0, 10),
    type: "entrada",
    amount: 1000,
    platform: "Nequi",
    note: "Movimiento",
  };
}
