import { z } from "zod";

import { optionalHttpUrlSchema } from "@/lib/site-config/url-schema";
import { transparencyEntrySchema } from "@/lib/transparency/types";

const donationsConfigSchema = z.object({
  nequiNumber: z.string(),
  nequiHolder: z.string(),
  paypalUrl: optionalHttpUrlSchema,
});

const socialLinksSchema = z.object({
  instagramUrl: optionalHttpUrlSchema,
  youtubeUrl: optionalHttpUrlSchema,
  tiktokUrl: optionalHttpUrlSchema,
  facebookUrl: optionalHttpUrlSchema.default(""),
});

export const transparencySummarySchema = z.object({
  totalRecaudado: z.number().int().nonnegative(),
  gastadoAyudasCalle: z.number().int().nonnegative(),
  dineroRestanteGuardado: z.number().int().nonnegative(),
});

const transparencyConfigSchema = z
  .object({
    lastUpdate: z.string().nullable(),
    nextUpdate: z.string().nullable(),
    summary: transparencySummarySchema.optional(),
    entries: z.array(transparencyEntrySchema),
  })
  .transform((data) => ({
    lastUpdate: data.lastUpdate,
    nextUpdate: data.nextUpdate,
    entries: data.entries,
    summary: data.summary ?? {
      totalRecaudado: 0,
      gastadoAyudasCalle: 0,
      dineroRestanteGuardado: 0,
    },
  }));

export const siteConfigSchema = z.object({
  donations: donationsConfigSchema,
  social: socialLinksSchema,
  transparency: transparencyConfigSchema,
});

export type DonationsConfig = z.infer<typeof donationsConfigSchema>;
export type SocialLinks = z.infer<typeof socialLinksSchema>;
export type TransparencySummaryStats = z.infer<
  typeof transparencySummarySchema
>;
export type TransparencyConfig = z.infer<typeof transparencyConfigSchema>;
export type SiteConfig = z.infer<typeof siteConfigSchema>;

export type SiteConfigRecord = SiteConfig & {
  updatedAt?: string;
  updatedBy?: string;
};
