import { HeartHandshake } from "lucide-react";
import Link from "next/link";

import { ThemeToggle } from "@/components/layout/ThemeToggle";
import { cn } from "@/lib/cn";
import { focusNav, focusRing } from "@/lib/focus-ring";

const navLinkHeader =
  "group relative inline-flex min-h-11 cursor-pointer items-center rounded-md px-2 py-2 text-xs font-medium text-aa-text-muted transition-colors hover:text-aa-accent focus-visible:text-aa-accent sm:px-3 sm:text-sm";

const navLinkHeaderUnderline =
  "bg-aa-accent pointer-events-none absolute bottom-1 left-1/2 h-0.5 w-0 -translate-x-1/2 transition-[width] duration-300 ease-out group-hover:w-[calc(100%-0.5rem)] group-focus-visible:w-[calc(100%-0.5rem)]";

const navLinks = [
  { href: "/#donar", label: "Donar" },
  { href: "/#transparencia", label: "Transparencia" },
];

export function SiteHeader() {
  return (
    <header className="border-aa-border bg-aa-bg/95 sticky top-0 z-50 border-b backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-5xl items-center justify-between gap-2 px-4 sm:gap-4 sm:px-6">
        <Link
          href="/"
          className={cn(
            "text-aa-text flex shrink-0 cursor-pointer items-center gap-2.5 rounded-lg transition-opacity hover:opacity-90",
            focusRing,
          )}
        >
          <HeartHandshake
            className="text-aa-accent size-8 shrink-0"
            strokeWidth={1.75}
            aria-hidden
          />
          <span className="text-sm font-semibold tracking-tight lowercase sm:text-base md:text-lg">
            Ayudando <span className="text-aa-accent">ando</span>
          </span>
        </Link>
        <div className="flex items-center gap-1 sm:gap-2">
          <nav aria-label="Principal" className="flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(navLinkHeader, focusNav)}
              >
                {link.label}
                <span className={navLinkHeaderUnderline} aria-hidden />
              </Link>
            ))}
          </nav>
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
