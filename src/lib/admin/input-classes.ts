import { cn } from "@/lib/cn";
import { focusInput, focusRing } from "@/lib/focus-ring";

export const adminInputClass = cn(
  "border-aa-border bg-aa-bg text-aa-text w-full rounded-lg border px-3 py-2 text-sm",
  focusInput,
);

export const adminButtonClass = cn(
  "bg-aa-accent text-aa-accent-foreground hover:bg-aa-accent-hover inline-flex cursor-pointer items-center justify-center rounded-lg px-4 py-2 text-sm font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-60",
  focusRing,
);

export const adminButtonSecondaryClass = cn(
  "border-aa-border text-aa-text hover:bg-aa-surface inline-flex cursor-pointer items-center justify-center rounded-lg border px-4 py-2 text-sm font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-60",
  focusRing,
);
