import Link from "next/link";
import { ArrowRight, HeartHandshake, ShieldCheck } from "lucide-react";

import { DonateSection } from "@/features/donate/donate-section";
import { TransparencyHomeSection } from "@/features/transparency/transparency-home-section";
import { cn } from "@/lib/cn";
import { focusLink, focusRing } from "@/lib/focus-ring";
import { getSiteConfig } from "@/lib/site-config/get-site-config";

export async function HomePage() {
  const { donations, social, transparency } = await getSiteConfig();

  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 sm:py-24">
      <section className="aa-hero-gradient border-aa-border bg-aa-surface overflow-hidden rounded-2xl border p-6 sm:p-12">
        <div className="aa-accent-stripe -mx-6 -mt-6 mb-6 sm:-mx-12 sm:-mt-12 sm:mb-10" />
        <p className="text-aa-accent text-sm font-semibold tracking-wider uppercase">
          Empresa Social
        </p>
        <h1 className="text-aa-text mt-4 max-w-2xl text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
          Ayuda real en la calle, con transparencia brutal
        </h1>
        <p className="text-aa-text-muted mt-6 max-w-2xl text-lg leading-relaxed">
          Ayudando-Ando documenta misiones en calle y publica cuánto se recauda
          y en qué se gasta. Sin fingir ONG, buscamos ayudar a quienes más lo
          necesitan por medio de las utilidades generadas.
        </p>
        <div className="mt-10 flex flex-wrap gap-4">
          <Link
            href="#donar"
            className={cn(
              "bg-aa-accent text-aa-accent-foreground hover:bg-aa-accent-hover inline-flex cursor-pointer items-center gap-2 rounded-lg px-5 py-3 text-sm font-semibold transition-colors",
              focusRing,
            )}
          >
            Cómo donar
            <ArrowRight className="size-4" aria-hidden />
          </Link>
          <Link
            href="#transparencia"
            className={cn(
              "border-aa-accent text-aa-accent hover:bg-aa-accent hover:text-aa-accent-foreground inline-flex cursor-pointer items-center gap-2 rounded-lg border px-5 py-3 text-sm font-semibold transition-colors",
              focusRing,
            )}
          >
            Ver transparencia
          </Link>
        </div>
      </section>

      <div className="mt-20 space-y-24">
        <DonateSection donations={donations} social={social} />
        <TransparencyHomeSection transparency={transparency} />
      </div>

      <section className="mt-24 grid gap-6 sm:grid-cols-2">
        <article className="border-aa-border bg-aa-surface rounded-xl border p-6">
          <HeartHandshake className="text-aa-accent size-8" aria-hidden />
          <h2 className="text-aa-text mt-4 text-xl font-semibold">
            Ayuda concreta
          </h2>
          <p className="text-aa-text-muted mt-2 leading-relaxed">
            Comida caliente, kits de dignidad y acompañamiento humano. Cada
            misión se documenta con respeto y permiso explícito.
          </p>
        </article>
        <article className="border-aa-border bg-aa-surface rounded-xl border p-6">
          <ShieldCheck className="text-aa-accent size-8" aria-hidden />
          <h2 className="text-aa-text mt-4 text-xl font-semibold">
            Cifras públicas
          </h2>
          <p className="text-aa-text-muted mt-2 leading-relaxed">
            Recaudo, gastos en calle y ahorros restantes explicados arriba y en
            el{" "}
            <Link
              href="/transparencia"
              className={cn(
                "text-aa-accent underline-offset-4 hover:underline",
                focusLink,
              )}
            >
              desglose completo
            </Link>
            . Actualizaciones tras cada hit importante.
          </p>
        </article>
      </section>
    </div>
  );
}
