import { getDefaultSiteConfig } from "@/lib/site-config/defaults";
import { readSiteConfigFromFirestore } from "@/lib/site-config/repository";
import type { SiteConfig } from "@/lib/site-config/types";
import { isFirebaseAdminConfigured } from "@/lib/firebase/config";

export async function getSiteConfig(): Promise<SiteConfig> {
  if (!isFirebaseAdminConfigured()) {
    return getDefaultSiteConfig();
  }

  try {
    const fromDb = await readSiteConfigFromFirestore();
    if (fromDb) {
      const { donations, social, transparency } = fromDb;
      return { donations, social, transparency };
    }
  } catch (error) {
    console.warn("[site-config] Firestore read failed, using defaults.", error);
  }

  return getDefaultSiteConfig();
}
