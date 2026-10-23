"use client";

import { AdminTextInput } from "@/features/admin/admin-field";
import type { SiteConfig } from "@/lib/site-config/types";

type AdminSocialSectionProps = {
  social: SiteConfig["social"];
  onUpdate: <K extends keyof SiteConfig["social"]>(
    key: K,
    value: SiteConfig["social"][K],
  ) => void;
};

export function AdminSocialSection({
  social,
  onUpdate,
}: AdminSocialSectionProps) {
  return (
    <section className="border-aa-border bg-aa-surface mt-6 rounded-xl border p-6">
      <h2 className="text-aa-text text-lg font-semibold">Redes sociales</h2>
      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        <AdminTextInput
          label="Instagram URL"
          value={social.instagramUrl}
          onChange={(event) => onUpdate("instagramUrl", event.target.value)}
        />
        <AdminTextInput
          label="YouTube URL"
          value={social.youtubeUrl}
          onChange={(event) => onUpdate("youtubeUrl", event.target.value)}
        />
        <AdminTextInput
          label="TikTok URL"
          value={social.tiktokUrl}
          onChange={(event) => onUpdate("tiktokUrl", event.target.value)}
        />
        <AdminTextInput
          label="Facebook URL"
          value={social.facebookUrl}
          onChange={(event) => onUpdate("facebookUrl", event.target.value)}
        />
      </div>
    </section>
  );
}
