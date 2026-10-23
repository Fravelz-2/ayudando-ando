import type { TransparencySummary } from "@/lib/transparency/types";
import { formatCop, formatPercent } from "@/lib/format-cop";

type TransparencySummaryCardsProps = {
  summary: TransparencySummary;
};

export function TransparencySummaryCards({
  summary,
}: TransparencySummaryCardsProps) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      <SummaryCard
        label="Total recaudado"
        value={formatCop(summary.totalRecaudado)}
      />
      <SummaryCard
        label="Gastado en ayudas en calle"
        value={formatCop(summary.gastadoAyudasCalle)}
      />
      <SummaryCard
        label="Dinero restante guardado"
        value={formatCop(summary.dineroRestanteGuardado)}
      />
      <SummaryCard
        label="% ayudas calle vs recaudo"
        value={
          summary.porcentajeAyudasSobreRecaudo === null
            ? "—"
            : formatPercent(summary.porcentajeAyudasSobreRecaudo)
        }
      />
    </div>
  );
}

function SummaryCard({ label, value }: { label: string; value: string }) {
  return (
    <dl className="border-aa-border bg-aa-surface rounded-xl border p-5">
      <dt className="text-aa-text-muted text-sm">{label}</dt>
      <dd className="text-aa-text mt-2 text-xl font-semibold tracking-tight break-words sm:text-2xl">
        {value}
      </dd>
    </dl>
  );
}
