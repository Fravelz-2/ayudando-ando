import { z } from "zod";

export const transparencyEntrySchema = z.object({
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  type: z.enum(["entrada", "salida"]),
  amount: z.number().int().positive(),
  platform: z
    .enum(["Nequi", "PayPal", "Efectivo", "Vaki"])
    .transform((value) => (value === "Vaki" ? "PayPal" : value))
    .pipe(z.enum(["Nequi", "PayPal", "Efectivo"])),
  note: z.string().min(1),
  category: z
    .enum(["ayuda-calle", "personal", "produccion", "ads", "otro"])
    .optional(),
});

export type TransparencyEntry = z.infer<typeof transparencyEntrySchema>;

export type TransparencySummary = {
  totalRecaudado: number;
  gastadoAyudasCalle: number;
  dineroRestanteGuardado: number;
  otrosGastos: number;
  totalSalidas: number;
  saldo: number;
  porcentajeAyudasSobreRecaudo: number | null;
};
