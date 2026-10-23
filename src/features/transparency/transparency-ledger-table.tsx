import { formatCop } from "@/lib/format-cop";
import type { TransparencyEntry } from "@/lib/transparency/types";
import { cn } from "@/lib/cn";

type TransparencyLedgerTableProps = {
  entries: TransparencyEntry[];
  emptyMessage?: string;
};

export function TransparencyLedgerTable({
  entries,
  emptyMessage = "Aún no hay movimientos publicados. Esta página se actualizará 48–72 h después del lanzamiento del primer video.",
}: TransparencyLedgerTableProps) {
  if (entries.length === 0) {
    return (
      <p className="text-aa-text-muted border-aa-border rounded-xl border border-dashed p-6 text-sm leading-relaxed">
        {emptyMessage}
      </p>
    );
  }

  return (
    <>
      <div
        className="border-aa-border divide-aa-border divide-y rounded-xl border md:hidden"
        role="list"
        aria-label="Movimientos de transparencia"
      >
        {entries.map((entry) => (
          <LedgerEntryCard
            key={`${entry.date}-${entry.note}-${entry.amount}`}
            entry={entry}
          />
        ))}
      </div>

      <div className="border-aa-border hidden overflow-x-auto rounded-xl border md:block">
        <table className="min-w-full text-left text-sm">
          <caption className="sr-only">Movimientos de transparencia</caption>
          <thead className="bg-aa-surface text-aa-text-muted">
            <tr>
              <th scope="col" className="px-4 py-3 font-medium">
                Fecha
              </th>
              <th scope="col" className="px-4 py-3 font-medium">
                Tipo
              </th>
              <th scope="col" className="px-4 py-3 font-medium">
                Monto
              </th>
              <th scope="col" className="px-4 py-3 font-medium">
                Plataforma
              </th>
              <th scope="col" className="px-4 py-3 font-medium">
                Nota
              </th>
            </tr>
          </thead>
          <tbody>
            {entries.map((entry) => (
              <tr
                key={`${entry.date}-${entry.note}-${entry.amount}`}
                className="border-aa-border border-t"
              >
                <td className="text-aa-text px-4 py-3 whitespace-nowrap">
                  {entry.date}
                </td>
                <td className="px-4 py-3">
                  <EntryTypeBadge type={entry.type} />
                </td>
                <td
                  className={cn(
                    "px-4 py-3 font-medium whitespace-nowrap",
                    entryAmountClass(entry.type),
                  )}
                >
                  {formatSignedCop(entry)}
                </td>
                <td className="text-aa-text-muted px-4 py-3">
                  {entry.platform}
                </td>
                <td className="text-aa-text-muted px-4 py-3">{entry.note}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}

function LedgerEntryCard({ entry }: { entry: TransparencyEntry }) {
  return (
    <article
      role="listitem"
      className={cn(
        "border-l-4 p-4",
        entry.type === "entrada"
          ? "border-l-aa-positive"
          : "border-l-aa-accent",
      )}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <EntryTypeBadge type={entry.type} />
          <p className="text-aa-text-muted mt-1 text-xs">{entry.date}</p>
        </div>
        <p
          className={cn(
            "shrink-0 text-base font-semibold",
            entryAmountClass(entry.type),
          )}
        >
          {formatSignedCop(entry)}
        </p>
      </div>
      <dl className="mt-3 space-y-2 text-sm">
        <div className="flex flex-wrap gap-x-2 gap-y-0.5">
          <dt className="text-aa-text-muted shrink-0">Plataforma</dt>
          <dd className="text-aa-text">{entry.platform}</dd>
        </div>
        {entry.note ? (
          <div>
            <dt className="text-aa-text-muted">Nota</dt>
            <dd className="text-aa-text-muted mt-0.5 break-words">
              {entry.note}
            </dd>
          </div>
        ) : null}
      </dl>
    </article>
  );
}

function entryAmountClass(type: TransparencyEntry["type"]) {
  return type === "entrada" ? "text-aa-positive" : "text-aa-accent";
}

function entryTypeBadgeClass(type: TransparencyEntry["type"]) {
  return type === "entrada"
    ? "bg-aa-positive/15 text-aa-positive"
    : "bg-aa-accent/15 text-aa-accent";
}

function formatSignedCop(entry: TransparencyEntry) {
  const prefix = entry.type === "entrada" ? "+" : "−";
  return `${prefix} ${formatCop(entry.amount)}`;
}

function EntryTypeBadge({ type }: { type: TransparencyEntry["type"] }) {
  return (
    <span
      className={cn(
        "inline-flex rounded-full px-2 py-0.5 text-xs font-medium capitalize",
        entryTypeBadgeClass(type),
      )}
    >
      {type}
    </span>
  );
}
