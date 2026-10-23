import { HeartHandshake } from "lucide-react";
import Link from "next/link";

import {
  FacebookBrandIcon,
  InstagramBrandIcon,
  TiktokBrandIcon,
  YoutubeBrandIcon,
} from "@/components/layout/social-brand-icons";
import { cn } from "@/lib/cn";
import { focusNav, focusRing } from "@/lib/focus-ring";
import { getSiteConfig } from "@/lib/site-config/get-site-config";
import type { SocialLinks } from "@/lib/site-config/types";
import { SITE_NAME } from "@/lib/site";

const footerNavLinks = [
  { href: "/#donar", label: "Cómo donar" },
  { href: "/#transparencia", label: "Transparencia" },
  { href: "/transparencia", label: "Desglose completo" },
] as const;

const socialPlatforms: Array<{
  key: keyof SocialLinks;
  label: string;
  Icon: typeof InstagramBrandIcon;
}> = [
  { key: "instagramUrl", label: "Instagram", Icon: InstagramBrandIcon },
  { key: "youtubeUrl", label: "YouTube", Icon: YoutubeBrandIcon },
  { key: "tiktokUrl", label: "TikTok", Icon: TiktokBrandIcon },
  { key: "facebookUrl", label: "Facebook", Icon: FacebookBrandIcon },
];

const footerTextLinkClass =
  "text-aa-text-muted hover:text-aa-text rounded-sm text-sm transition-colors";

const socialButtonClass = cn(
  "text-aa-text-muted hover:text-aa-accent hover:border-aa-accent/40 hover:bg-aa-surface",
  "inline-flex size-10 cursor-pointer items-center justify-center rounded-full border border-aa-border transition-colors",
  focusRing,
);

export async function SiteFooter() {
  const { social } = await getSiteConfig();
  const year = new Date().getFullYear();
  const activeSocial = socialPlatforms.filter(
    (platform) => social[platform.key],
  );

  return (
    <footer className="border-aa-border bg-aa-bg-elevated mt-auto border-t">
      <div className="aa-accent-stripe w-full" />
      <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-5">
            <Link
              href="/"
              className={cn(
                "text-aa-text inline-flex cursor-pointer items-center gap-2.5 rounded-lg",
                focusRing,
              )}
            >
              <HeartHandshake
                className="text-aa-accent size-8 shrink-0"
                strokeWidth={1.75}
                aria-hidden
              />
              <span className="text-lg font-semibold tracking-tight lowercase">
                Ayudando <span className="text-aa-accent">ando</span>
              </span>
            </Link>
            <p className="text-aa-text-muted mt-4 max-w-sm text-sm leading-relaxed">
              Empresa Social, dedicada a ayudar en la calle. Publicamos cuánto
              se recauda y en qué se gasta, con honestidad y transparencia
              pública, en esta web oficial.
            </p>
          </div>

          <div className="lg:col-span-3">
            <h2 className="text-aa-text text-sm font-semibold tracking-wide uppercase">
              Enlaces
            </h2>
            <nav
              aria-label="Pie de página"
              className="mt-4 flex flex-col gap-2"
            >
              {footerNavLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(footerTextLinkClass, focusNav)}
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>

          <div className="lg:col-span-4">
            <h2 className="text-aa-text text-sm font-semibold tracking-wide uppercase">
              Redes oficiales
            </h2>
            <p className="text-aa-text-muted mt-4 text-sm leading-relaxed">
              Misiones y actualizaciones del proyecto. Los datos oficiales para
              donar están publicados en esta web.
            </p>
            {activeSocial.length > 0 ? (
              <div className="mt-4 flex flex-wrap gap-2">
                {activeSocial.map(({ key, label, Icon }) => (
                  <a
                    key={key}
                    href={social[key]}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={socialButtonClass}
                    aria-label={label}
                  >
                    <Icon className="size-5" />
                  </a>
                ))}
              </div>
            ) : (
              <p className="text-aa-text-muted mt-4 text-sm">
                Próximamente en redes sociales.
              </p>
            )}
          </div>
        </div>

        <div className="border-aa-border mt-10 flex flex-col gap-2 border-t pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-aa-text-muted text-xs">
            © {year} {SITE_NAME}. Empresa Social · Colombia.
          </p>
          <p className="text-aa-text-muted text-xs">
            Ayudando andamos · transparencia pública
          </p>
        </div>
      </div>
    </footer>
  );
}
