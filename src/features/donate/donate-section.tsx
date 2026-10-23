import Link from "next/link";
import { AlertTriangle, ExternalLink } from "lucide-react";

import { DonateDetailRow } from "@/features/donate/donate-detail-row";
import { formatPaypalDisplay } from "@/features/donate/format-paypal-display";
import { cn } from "@/lib/cn";
import { formatNequiNumber } from "@/lib/format-nequi";
import { focusLink } from "@/lib/focus-ring";
import type { DonationsConfig, SocialLinks } from "@/lib/site-config/types";

const socialNetworkLabels: Record<keyof SocialLinks, string> = {
  instagramUrl: "Instagram",
  youtubeUrl: "YouTube",
  tiktokUrl: "TikTok",
  facebookUrl: "Facebook",
};

function getActiveSocialLinks(social: SocialLinks) {
  const links: Array<{ key: keyof SocialLinks; label: string; url: string }> =
    [];

  for (const key of Object.keys(socialNetworkLabels) as Array<
    keyof SocialLinks
  >) {
    const url = social[key];
    if (url) {
      links.push({ key, label: socialNetworkLabels[key], url });
    }
  }

  return links;
}

type DonateSectionProps = {
  donations: DonationsConfig;
  social: SocialLinks;
  id?: string;
};

export function DonateSection({
  donations,
  social,
  id = "donar",
}: DonateSectionProps) {
  const socialLinks = getActiveSocialLinks(social);
  const nequiCopyValue = donations.nequiNumber.replace(/\D/g, "");

  return (
    <section id={id} className="scroll-mt-20">
      <header>
        <h2 className="text-aa-text text-2xl font-bold tracking-tight sm:text-3xl">
          Cómo donar
        </h2>
        <p className="text-aa-text-muted mt-4 max-w-3xl leading-relaxed">
          {socialLinks.length > 0 ? (
            <>
              Usa solo los canales oficiales en nuestras redes (
              {socialLinks.map((item, index) => (
                <span key={item.key}>
                  {index > 0 ? ", " : null}
                  <a
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={cn(
                      "text-aa-accent underline-offset-4 hover:underline",
                      focusLink,
                    )}
                  >
                    {item.label}
                  </a>
                </span>
              ))}
              ).{" "}
            </>
          ) : (
            <>
              Confirma siempre los canales de donación en nuestras redes
              oficiales antes de transferir.{" "}
            </>
          )}
          Publicamos cada movimiento en la{" "}
          <Link
            href="#transparencia"
            className={cn(
              "text-aa-accent underline-offset-4 hover:underline",
              focusLink,
            )}
          >
            sección de transparencia
          </Link>{" "}
          y el{" "}
          <Link
            href="/transparencia"
            className={cn(
              "text-aa-accent underline-offset-4 hover:underline",
              focusLink,
            )}
          >
            desglose completo
          </Link>
          .
        </p>
      </header>

      <div className="mt-8 space-y-4">
        {donations.nequiNumber ? (
          <article className="border-aa-border bg-aa-surface rounded-xl border p-6">
            <h3 className="text-aa-text text-lg font-semibold">
              Nequi y Bre-B
            </h3>
            <p className="text-aa-text-muted mt-2 max-w-2xl text-sm leading-relaxed">
              En Colombia puedes enviar por Nequi o por el sistema de llaves
              Bre-B. Es el mismo número en ambos.
            </p>
            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              <div className="border-aa-border bg-aa-bg rounded-lg border p-4">
                <h4 className="text-aa-text text-sm font-semibold">Nequi</h4>
                <p className="text-aa-text-muted mt-1 text-xs leading-relaxed">
                  Transferencia directa desde la app Nequi.
                </p>
                <dl className="mt-3 space-y-3">
                  <DonateDetailRow
                    label="Número"
                    value={formatNequiNumber(donations.nequiNumber)}
                    copyValue={nequiCopyValue}
                  />
                  {donations.nequiHolder ? (
                    <DonateDetailRow
                      label="A nombre de"
                      value={donations.nequiHolder}
                    />
                  ) : null}
                </dl>
              </div>
              <div className="border-aa-border bg-aa-bg rounded-lg border p-4">
                <h4 className="text-aa-text text-sm font-semibold">Bre-B</h4>
                <p className="text-aa-text-muted mt-1 text-xs leading-relaxed">
                  Llave para enviar desde apps de bancos con Bre-B.
                </p>
                <dl className="mt-3 space-y-3">
                  <DonateDetailRow
                    label="Llave"
                    value={formatNequiNumber(donations.nequiNumber)}
                    copyValue={nequiCopyValue}
                  />
                </dl>
                <p className="text-aa-text-muted mt-3 text-xs leading-relaxed">
                  Mismo número de celular que Nequi.
                </p>
              </div>
            </div>
          </article>
        ) : null}

        {donations.paypalUrl ? (
          <DonationChannel
            title="PayPal"
            description="Donaciones internacionales desde cualquier país."
            value={formatPaypalDisplay(donations.paypalUrl)}
            href={donations.paypalUrl}
          />
        ) : null}
      </div>

      <div className="border-aa-warning/30 bg-aa-warning/10 mt-8 flex gap-3 rounded-xl border p-5">
        <AlertTriangle
          className="text-aa-warning mt-0.5 size-5 shrink-0"
          aria-hidden
        />
        <div>
          <h3 className="text-aa-text font-semibold">Anti-fraude</h3>
          <p className="text-aa-text-muted mt-2 text-sm leading-relaxed">
            Solo registro donaciones que veo en mi Nequi, cuenta con la llave
            Bre-B o PayPal. Usa el link de mi bio o el número oficial. No
            transfieras a cuentas que te escriban por DM.
          </p>
        </div>
      </div>
    </section>
  );
}

function DonationChannel({
  title,
  description,
  value,
  href,
}: {
  title: string;
  description: string;
  value: string;
  href: string;
}) {
  return (
    <article className="border-aa-border bg-aa-surface rounded-xl border p-6">
      <h3 className="text-aa-text text-lg font-semibold">{title}</h3>
      <p className="text-aa-text-muted mt-2 text-sm leading-relaxed">
        {description}
      </p>
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={cn(
          "text-aa-accent mt-4 inline-flex max-w-full flex-wrap items-center gap-2 font-medium break-all underline-offset-4 hover:underline",
          focusLink,
        )}
      >
        {value}
        <ExternalLink className="size-4" aria-hidden />
      </a>
    </article>
  );
}
