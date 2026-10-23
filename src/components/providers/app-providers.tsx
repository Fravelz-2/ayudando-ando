"use client";

import { Analytics } from "@vercel/analytics/react";

export function AppProviders({ children }: { children: React.ReactNode }) {
  return (
    <>
      {children}
      <Analytics />
    </>
  );
}
