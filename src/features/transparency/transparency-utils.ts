const displayDateFormatter = new Intl.DateTimeFormat("es-CO", {
  dateStyle: "long",
});

export function formatDisplayDate(isoDate: string | null): string {
  if (!isoDate) return "Por definir";
  const parsed = new Date(`${isoDate}T12:00:00`);
  if (Number.isNaN(parsed.getTime())) return isoDate;
  return displayDateFormatter.format(parsed);
}
