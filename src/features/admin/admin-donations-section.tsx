"use client";

import { AdminTextInput } from "@/features/admin/admin-field";
import type { SiteConfig } from "@/lib/site-config/types";

type AdminDonationsSectionProps = {
  donations: SiteConfig["donations"];
  onUpdate: <K extends keyof SiteConfig["donations"]>(
    key: K,
    value: SiteConfig["donations"][K],
  ) => void;
};

export function AdminDonationsSection({
  donations,
  onUpdate,
}: AdminDonationsSectionProps) {
  return (
    <section className="border-aa-border bg-aa-surface mt-8 rounded-xl border p-6">
      <h2 className="text-aa-text text-lg font-semibold">Donaciones</h2>
      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        <AdminTextInput
          label="Nequi / Bre-B (número de celular)"
          value={donations.nequiNumber}
          onChange={(event) => onUpdate("nequiNumber", event.target.value)}
        />
        <AdminTextInput
          label="Titular Nequi"
          value={donations.nequiHolder}
          onChange={(event) => onUpdate("nequiHolder", event.target.value)}
        />
        <p className="text-aa-text-muted text-sm leading-relaxed sm:col-span-2">
          El mismo número se muestra en la web para Nequi y como llave Bre-B. El
          titular solo aplica a transferencias Nequi.
        </p>
        <AdminTextInput
          label="PayPal.me URL"
          value={donations.paypalUrl}
          onChange={(event) => onUpdate("paypalUrl", event.target.value)}
        />
      </div>
    </section>
  );
}
