import { formatDisplayDate } from "@/features/transparency/transparency-utils";

type TransparencyUpdateDatesProps = {
  lastUpdate: string | null;
  nextUpdate: string | null;
};

export function TransparencyUpdateDates({
  lastUpdate,
  nextUpdate,
}: TransparencyUpdateDatesProps) {
  return (
    <p className="text-aa-text-muted mt-4 leading-relaxed">
      <span className="block sm:inline">
        Última actualización: {formatDisplayDate(lastUpdate)}
      </span>
      <span className="hidden sm:inline"> · </span>
      <span className="block sm:inline">
        Próxima: {formatDisplayDate(nextUpdate)}
      </span>
    </p>
  );
}
