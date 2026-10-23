"use client";

import { ChevronDown } from "lucide-react";
import { useMemo, useState } from "react";

import { AdminSelect, AdminTextInput } from "@/features/admin/admin-field";
import { entryCategories } from "@/features/admin/admin-utils";
import { adminButtonSecondaryClass } from "@/lib/admin/input-classes";
import { cn } from "@/lib/cn";
import { focusRing } from "@/lib/focus-ring";
import { formatCop } from "@/lib/format-cop";
import type { TransparencyEntry } from "@/lib/transparency/types";

type AdminTransparencyMovementsProps = {
  entries: TransparencyEntry[];
  onUpdateEntry: (index: number, patch: Partial<TransparencyEntry>) => void;
  onAddEntry: () => void;
  onRemoveEntry: (index: number) => void;
};

type TypeFilter = "all" | TransparencyEntry["type"];

function getCategoryLabel(category: TransparencyEntry["category"]): string {
  if (!category) return "";
  return (
    entryCategories.find((option) => option.value === category)?.label ??
    category
  );
}

function matchesEntryFilter(
  entry: TransparencyEntry,
  query: string,
  typeFilter: TypeFilter,
): boolean {
  if (typeFilter !== "all" && entry.type !== typeFilter) {
    return false;
  }

  const normalizedQuery = query.trim().toLowerCase();
  if (!normalizedQuery) {
    return true;
  }

  const haystack = [
    entry.date,
    entry.type,
    entry.platform,
    entry.note,
    String(entry.amount),
    getCategoryLabel(entry.category),
  ]
    .join(" ")
    .toLowerCase();

  return haystack.includes(normalizedQuery);
}

export function AdminTransparencyMovements({
  entries,
  onUpdateEntry,
  onAddEntry,
  onRemoveEntry,
}: AdminTransparencyMovementsProps) {
  const [query, setQuery] = useState("");
  const [typeFilter, setTypeFilter] = useState<TypeFilter>("all");
  const [expandedIndex, setExpandedIndex] = useState<number | null>(null);

  const visibleEntries = useMemo(
    () =>
      entries
        .map((entry, index) => ({ entry, index }))
        .filter(({ entry }) => matchesEntryFilter(entry, query, typeFilter)),
    [entries, query, typeFilter],
  );

  function handleAddEntry() {
    onAddEntry();
    setExpandedIndex(0);
    setQuery("");
    setTypeFilter("all");
  }

  function toggleExpanded(index: number) {
    setExpandedIndex((current) => (current === index ? null : index));
  }

  return (
    <>
      <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
        <h3 className="text-aa-text font-medium">Movimientos</h3>
        <button
          type="button"
          onClick={handleAddEntry}
          className={adminButtonSecondaryClass}
        >
          Agregar movimiento
        </button>
      </div>

      {entries.length === 0 ? (
        <p className="text-aa-text-muted mt-4 text-sm">
          No hay movimientos. Agrega el primero.
        </p>
      ) : (
        <>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            <AdminTextInput
              label="Buscar"
              value={query}
              placeholder="Nota, fecha, plataforma, monto…"
              onChange={(event) => setQuery(event.target.value)}
            />
            <AdminSelect
              label="Tipo"
              value={typeFilter}
              onChange={(event) =>
                setTypeFilter(event.target.value as TypeFilter)
              }
            >
              <option value="all">Todos</option>
              <option value="entrada">Entrada</option>
              <option value="salida">Salida</option>
            </AdminSelect>
          </div>

          <p className="text-aa-text-muted mt-3 text-xs">
            Mostrando {visibleEntries.length} de {entries.length} movimientos.
            Toca un movimiento para editarlo.
          </p>

          {visibleEntries.length === 0 ? (
            <p className="text-aa-text-muted border-aa-border mt-3 rounded-lg border border-dashed p-4 text-sm">
              Ningún movimiento coincide con el filtro.
            </p>
          ) : (
            <div className="border-aa-border divide-aa-border mt-3 max-h-[min(70vh,40rem)] divide-y overflow-y-auto rounded-lg border">
              {visibleEntries.map(({ entry, index }) => (
                <TransparencyEntryAccordion
                  key={`${entry.date}-${index}-${entry.note}`}
                  entry={entry}
                  index={index}
                  isExpanded={expandedIndex === index}
                  onToggle={() => toggleExpanded(index)}
                  onUpdate={onUpdateEntry}
                  onRemove={onRemoveEntry}
                />
              ))}
            </div>
          )}
        </>
      )}
    </>
  );
}

type TransparencyEntryAccordionProps = {
  entry: TransparencyEntry;
  index: number;
  isExpanded: boolean;
  onToggle: () => void;
  onUpdate: (index: number, patch: Partial<TransparencyEntry>) => void;
  onRemove: (index: number) => void;
};

function TransparencyEntryAccordion({
  entry,
  index,
  isExpanded,
  onToggle,
  onUpdate,
  onRemove,
}: TransparencyEntryAccordionProps) {
  const categoryLabel = getCategoryLabel(entry.category);
  const summaryNote =
    entry.note.length > 72 ? `${entry.note.slice(0, 72)}…` : entry.note;

  return (
    <article className="bg-aa-bg">
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={isExpanded}
        className={cn(
          "hover:bg-aa-surface flex w-full cursor-pointer items-start gap-3 px-4 py-3 text-left transition-colors",
          focusRing,
        )}
      >
        <ChevronDown
          className={cn(
            "text-aa-text-muted mt-0.5 size-4 shrink-0 transition-transform",
            isExpanded && "rotate-180",
          )}
          aria-hidden
        />
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <span className="text-aa-text text-sm font-medium">
              {entry.date}
            </span>
            <span
              className={cn(
                "rounded-full px-2 py-0.5 text-xs font-medium capitalize",
                entry.type === "entrada"
                  ? "bg-aa-positive/15 text-aa-positive"
                  : "bg-aa-accent/15 text-aa-accent",
              )}
            >
              {entry.type}
            </span>
            <span className="text-aa-text text-sm font-semibold">
              {formatCop(entry.amount)}
            </span>
            <span className="text-aa-text-muted text-sm">{entry.platform}</span>
            {categoryLabel ? (
              <span className="text-aa-text-muted text-xs">
                {categoryLabel}
              </span>
            ) : null}
          </div>
          <p className="text-aa-text-muted mt-1 truncate text-sm">
            {summaryNote}
          </p>
        </div>
      </button>

      {isExpanded ? (
        <div className="border-aa-border border-t px-4 pt-4 pb-4">
          <div className="grid gap-3 sm:grid-cols-2">
            <AdminTextInput
              label="Fecha"
              type="date"
              value={entry.date}
              onChange={(event) =>
                onUpdate(index, { date: event.target.value })
              }
            />
            <AdminSelect
              label="Tipo"
              value={entry.type}
              onChange={(event) =>
                onUpdate(index, {
                  type: event.target.value as TransparencyEntry["type"],
                })
              }
            >
              <option value="entrada">Entrada</option>
              <option value="salida">Salida</option>
            </AdminSelect>
            <AdminTextInput
              label="Monto (COP)"
              type="number"
              min={1}
              value={entry.amount}
              onChange={(event) =>
                onUpdate(index, { amount: Number(event.target.value) })
              }
            />
            <AdminSelect
              label="Plataforma"
              value={entry.platform}
              onChange={(event) =>
                onUpdate(index, {
                  platform: event.target.value as TransparencyEntry["platform"],
                })
              }
            >
              <option value="Nequi">Nequi</option>
              <option value="PayPal">PayPal</option>
              <option value="Efectivo">Efectivo</option>
            </AdminSelect>
            <AdminSelect
              label="Categoría (salidas)"
              value={entry.category ?? ""}
              onChange={(event) =>
                onUpdate(index, {
                  category:
                    event.target.value === ""
                      ? undefined
                      : (event.target.value as NonNullable<
                          TransparencyEntry["category"]
                        >),
                })
              }
            >
              {entryCategories.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </AdminSelect>
            <AdminTextInput
              label="Nota"
              className="sm:col-span-2"
              value={entry.note}
              onChange={(event) =>
                onUpdate(index, { note: event.target.value })
              }
            />
          </div>
          <button
            type="button"
            onClick={() => onRemove(index)}
            className="text-aa-accent mt-3 cursor-pointer text-sm font-medium hover:underline"
          >
            Eliminar
          </button>
        </div>
      ) : null}
    </article>
  );
}
