import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { TransparencyLedgerTable } from "@/features/transparency/transparency-ledger-table";
import { TransparencySummaryCards } from "@/features/transparency/transparency-summary-cards";
import { TransparencyUpdateDates } from "@/features/transparency/transparency-update-dates";
import { cn } from "@/lib/cn";
import { focusRing } from "@/lib/focus-ring";
import {
  getTransparencySummary,
  sortEntriesByDateDesc,
} from "@/lib/transparency/calculate-summary";
import type { TransparencyConfig } from "@/lib/site-config/types";

const RECENT_ENTRIES_LIMIT = 5;

type TransparencyHomeSectionProps = {
  transparency: TransparencyConfig;
  id?: string;
};

export function TransparencyHomeSection({
  transparency,
  id = "transparencia",
}: TransparencyHomeSectionProps) {
  const summary = getTransparencySummary(transparency.summary);
  const entries = sortEntriesByDateDesc(transparency.entries);
  const recentEntries = entries.slice(0, RECENT_ENTRIES_LIMIT);
  const hasMoreEntries = entries.length > RECENT_ENTRIES_LIMIT;

  return (
    <section id={id} className="scroll-mt-20">
      <header className="max-w-3xl">
        <h2 className="text-aa-text text-2xl font-bold tracking-tight sm:text-3xl">
          Transparencia
        </h2>
        <TransparencyUpdateDates
          lastUpdate={transparency.lastUpdate}
          nextUpdate={transparency.nextUpdate}
        />
      </header>

      <div className="mt-8">
        <TransparencySummaryCards summary={summary} />
        <p className="text-aa-text-muted mt-4 text-sm leading-relaxed">
          Las cifras del resumen se publican de forma manual y pueden no
          coincidir con la suma de los movimientos de la tabla.
        </p>
      </div>

      <div className="mt-10">
        <h3 className="text-aa-text text-lg font-semibold">
          Últimos movimientos
        </h3>
        <div className="mt-4">
          <TransparencyLedgerTable
            entries={recentEntries}
            emptyMessage="Aún no hay movimientos publicados. El desglose aparecerá aquí tras el primer hit importante."
          />
        </div>
        {hasMoreEntries ? (
          <p className="text-aa-text-muted mt-3 text-sm">
            Mostrando los {RECENT_ENTRIES_LIMIT} movimientos más recientes de{" "}
            {entries.length} en total.
          </p>
        ) : null}
      </div>

      <div className="mt-8">
        <Link
          href="/transparencia"
          className={cn(
            "border-aa-accent text-aa-accent hover:bg-aa-accent hover:text-aa-accent-foreground inline-flex w-full cursor-pointer flex-wrap items-center justify-center gap-2 rounded-lg border px-4 py-3 text-center text-sm font-semibold transition-colors sm:w-auto sm:justify-start sm:px-5 sm:text-left",
            focusRing,
          )}
        >
          Ver desglose completo
          <ArrowRight className="size-4" aria-hidden />
        </Link>
      </div>
    </section>
  );
}
