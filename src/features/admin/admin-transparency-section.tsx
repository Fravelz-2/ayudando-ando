"use client";

import { AdminTextInput } from "@/features/admin/admin-field";
import { AdminTransparencyMovements } from "@/features/admin/admin-transparency-movements";
import type {
  SiteConfig,
  TransparencySummaryStats,
} from "@/lib/site-config/types";
import type { TransparencyEntry } from "@/lib/transparency/types";

type AdminTransparencySectionProps = {
  transparency: SiteConfig["transparency"];
  onUpdate: <K extends keyof SiteConfig["transparency"]>(
    key: K,
    value: SiteConfig["transparency"][K],
  ) => void;
  onUpdateSummary: <K extends keyof TransparencySummaryStats>(
    key: K,
    value: TransparencySummaryStats[K],
  ) => void;
  onUpdateEntry: (index: number, patch: Partial<TransparencyEntry>) => void;
  onAddEntry: () => void;
  onRemoveEntry: (index: number) => void;
};

export function AdminTransparencySection({
  transparency,
  onUpdate,
  onUpdateSummary,
  onUpdateEntry,
  onAddEntry,
  onRemoveEntry,
}: AdminTransparencySectionProps) {
  return (
    <section className="border-aa-border bg-aa-surface mt-6 rounded-xl border p-6">
      <h2 className="text-aa-text text-lg font-semibold">Transparencia</h2>
      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        <div>
          <AdminTextInput
            label="Última actualización"
            type="date"
            value={transparency.lastUpdate ?? ""}
            readOnly
          />
          <p className="text-aa-text-muted mt-1 text-xs">
            Se actualiza sola al guardar cambios en estadísticas o movimientos.
          </p>
        </div>
        <AdminTextInput
          label="Próxima actualización (YYYY-MM-DD)"
          type="date"
          value={transparency.nextUpdate ?? ""}
          onChange={(event) =>
            onUpdate("nextUpdate", event.target.value || null)
          }
        />
      </div>

      <div className="mt-6">
        <h3 className="text-aa-text font-medium">Estadísticas públicas</h3>
        <p className="text-aa-text-muted mt-1 text-sm">
          Cifras que se muestran en inicio y transparencia. Puedes ajustarlas
          sin depender del desglose de movimientos. Si cambias montos aquí,
          revísalas junto al ledger antes de publicar.
        </p>
        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <AdminTextInput
            label="Total recaudado (COP)"
            type="number"
            min={0}
            value={transparency.summary.totalRecaudado}
            onChange={(event) =>
              onUpdateSummary("totalRecaudado", Number(event.target.value) || 0)
            }
          />
          <AdminTextInput
            label="Gastado en ayudas en calle (COP)"
            type="number"
            min={0}
            value={transparency.summary.gastadoAyudasCalle}
            onChange={(event) =>
              onUpdateSummary(
                "gastadoAyudasCalle",
                Number(event.target.value) || 0,
              )
            }
          />
          <AdminTextInput
            label="Dinero restante guardado (COP)"
            type="number"
            min={0}
            value={transparency.summary.dineroRestanteGuardado}
            onChange={(event) =>
              onUpdateSummary(
                "dineroRestanteGuardado",
                Number(event.target.value) || 0,
              )
            }
          />
        </div>
      </div>

      <AdminTransparencyMovements
        entries={transparency.entries}
        onUpdateEntry={onUpdateEntry}
        onAddEntry={onAddEntry}
        onRemoveEntry={onRemoveEntry}
      />
    </section>
  );
}
