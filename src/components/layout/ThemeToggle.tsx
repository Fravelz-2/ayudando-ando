"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { useSyncExternalStore } from "react";

import { cn } from "@/lib/cn";
import { focusRing } from "@/lib/focus-ring";

function useHydrated() {
  return useSyncExternalStore(
    (onStoreChange) => {
      const frame = requestAnimationFrame(() => onStoreChange());
      return () => cancelAnimationFrame(frame);
    },
    () => true,
    () => false,
  );
}

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const hydrated = useHydrated();
  const isDark = hydrated && resolvedTheme === "dark";

  return (
    <button
      type="button"
      className={cn(
        "text-aa-text-muted hover:text-aa-accent inline-flex min-h-11 min-w-11 shrink-0 cursor-pointer items-center justify-center rounded-md transition-colors",
        "hover:bg-aa-surface focus-visible:bg-aa-surface focus-visible:text-aa-accent",
        focusRing,
      )}
      aria-label={isDark ? "Activar modo claro" : "Activar modo oscuro"}
      onClick={() => setTheme(isDark ? "light" : "dark")}
    >
      {isDark ? (
        <Sun className="size-5" aria-hidden />
      ) : (
        <Moon className="size-5" aria-hidden />
      )}
    </button>
  );
}
