import rawLedger from "@/data/transparency-entries.json";
import { calculateTransparencySummary } from "@/lib/transparency/calculate-summary";
import { siteConfigSchema, type SiteConfig } from "@/lib/site-config/types";

const DEFAULT_INSTAGRAM_URL = "https://www.instagram.com/_ayudando_ando/";
const DEFAULT_YOUTUBE_URL = "https://www.youtube.com/@ayudando_ando";
const DEFAULT_TIKTOK_URL = "https://www.tiktok.com/@_ayudando_ando";

export function getDefaultSiteConfig(): SiteConfig {
  const entries = rawLedger.entries;
  const calculated = calculateTransparencySummary(entries);

  return siteConfigSchema.parse({
    donations: {
      nequiNumber: process.env.NEXT_PUBLIC_NEQUI_NUMBER?.trim() ?? "",
      nequiHolder:
        process.env.NEXT_PUBLIC_NEQUI_HOLDER?.trim() ?? "Marisol Otavo",
      paypalUrl: process.env.NEXT_PUBLIC_PAYPAL_URL?.trim() ?? "",
    },
    social: {
      instagramUrl:
        process.env.NEXT_PUBLIC_INSTAGRAM_URL?.trim() ?? DEFAULT_INSTAGRAM_URL,
      youtubeUrl:
        process.env.NEXT_PUBLIC_YOUTUBE_URL?.trim() ?? DEFAULT_YOUTUBE_URL,
      tiktokUrl:
        process.env.NEXT_PUBLIC_TIKTOK_URL?.trim() ?? DEFAULT_TIKTOK_URL,
      facebookUrl: process.env.NEXT_PUBLIC_FACEBOOK_URL?.trim() ?? "",
    },
    transparency: {
      lastUpdate:
        process.env.NEXT_PUBLIC_TRANSPARENCY_LAST_UPDATE?.trim() || null,
      nextUpdate:
        process.env.NEXT_PUBLIC_TRANSPARENCY_NEXT_UPDATE?.trim() || null,
      summary: {
        totalRecaudado: calculated.totalRecaudado,
        gastadoAyudasCalle: calculated.gastadoAyudasCalle,
        dineroRestanteGuardado: 0,
      },
      entries,
    },
  });
}
