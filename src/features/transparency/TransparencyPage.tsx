import Link from "next/link";
import { ArrowLeft } from "lucide-react";

import { TransparencyLedgerTable } from "@/features/transparency/transparency-ledger-table";
import { TransparencySummaryCards } from "@/features/transparency/transparency-summary-cards";
import { TransparencyUpdateDates } from "@/features/transparency/transparency-update-dates";
import { cn } from "@/lib/cn";
import { focusLink } from "@/lib/focus-ring";
import { getSiteConfig } from "@/lib/site-config/get-site-config";
import {
  getTransparencySummary,
  sortEntriesByDateDesc,
} from "@/lib/transparency/calculate-summary";

export async function TransparencyPage() {
  const { transparency } = await getSiteConfig();
  const summary = getTransparencySummary(transparency.summary);
  const entries = sortEntriesByDateDesc(transparency.entries);

  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 sm:py-16">
      <header className="max-w-3xl">
        <Link
          href="/"
          className={cn(
            "text-aa-text-muted hover:text-aa-accent -ml-1 inline-flex min-h-11 items-center gap-2 text-sm font-medium transition-colors",
            focusLink,
          )}
        >
          <ArrowLeft className="size-4 shrink-0" aria-hidden />
          Volver al inicio
        </Link>
        <h1 className="text-aa-text mt-4 text-3xl font-bold tracking-tight sm:text-4xl">
          Transparencia
        </h1>
        <TransparencyUpdateDates
          lastUpdate={transparency.lastUpdate}
          nextUpdate={transparency.nextUpdate}
        />
      </header>

      <section className="mt-10">
        <TransparencySummaryCards summary={summary} />
        <p className="text-aa-text-muted mt-4 text-sm leading-relaxed">
          Las cifras del resumen se publican de forma manual y pueden no
          coincidir con la suma de los movimientos de la tabla.
        </p>
      </section>

      <section className="mt-12">
        <h2 className="text-aa-text text-xl font-semibold">
          Desglose por fecha
        </h2>
        <div className="mt-4">
          <TransparencyLedgerTable entries={entries} />
        </div>
      </section>

      <section className="border-aa-border bg-aa-surface mt-12 rounded-xl border p-6 sm:p-8">
        <h2 className="text-aa-text text-xl font-semibold">
          La misión del proyecto
        </h2>
        <div className="text-aa-text-muted mt-4 space-y-4 leading-relaxed">
          <p>
            Empezamos en la calle con lo que llega por donaciones: ayuda directa
            a quienes más lo necesitan. Cada misión se documenta y aquí
            publicamos cuánto entra, cuánto sale y qué queda reservado.
          </p>
          <p>
            Con esa transparencia buscamos generar confianza, sumar más personas
            que quieran donar y, con ello, llegar a más gente en situación de
            calle.
          </p>
          <p>
            Otra parte del recaudo se ahorra para construir Ayudando-Ando como
            empresa social: una tienda de productos con infraestructura propia,
            para sostener las misiones a largo plazo con ingresos de la marca,
            no solo con donaciones, sino también para generar infraestructura y
            edificios usados directamente para ayudar, reformar y cambiar la
            vida de las personas en situación de calle.
          </p>
        </div>
      </section>
    </div>
  );
}
