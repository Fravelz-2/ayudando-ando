import { CopyValueButton } from "@/features/donate/copy-value-button";

type DonateDetailRowProps = {
  label: string;
  value: string;
  copyValue?: string;
};

export function DonateDetailRow({
  label,
  value,
  copyValue,
}: DonateDetailRowProps) {
  return (
    <>
      <dt className="text-aa-text-muted text-sm">{label}</dt>
      <dd className="text-aa-text mt-0.5 flex items-start justify-between gap-3 text-base font-semibold tracking-wide sm:text-lg">
        <span className="min-w-0 break-all">{value}</span>
        {copyValue ? (
          <CopyValueButton
            value={copyValue}
            label={`Copiar ${label.toLowerCase()}`}
          />
        ) : null}
      </dd>
    </>
  );
}
