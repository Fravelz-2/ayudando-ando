import { SITE_CONFIG_DOC_PATH } from "@/lib/firebase/constants";
import { getAdminFirestore } from "@/lib/firebase/admin";
import { isFirebaseAdminConfigured } from "@/lib/firebase/config";
import { calculateTransparencySummary } from "@/lib/transparency/calculate-summary";
import type { TransparencyEntry } from "@/lib/transparency/types";
import {
  siteConfigSchema,
  type SiteConfig,
  type SiteConfigRecord,
} from "@/lib/site-config/types";

function normalizeSiteConfigData(data: Record<string, unknown>): unknown {
  const next: Record<string, unknown> = { ...data };

  if (data.donations && typeof data.donations === "object") {
    const donations = data.donations as Record<string, unknown>;
    const {
      vakiUrl: _vakiUrl,
      nequiKey: _nequiKey,
      ...donationsClean
    } = donations;
    void _vakiUrl;
    void _nequiKey;
    next.donations = donationsClean;
  }

  if (data.social && typeof data.social === "object") {
    const social = data.social as Record<string, unknown>;
    next.social = {
      facebookUrl: "",
      ...social,
    };
  }

  const transparency = data.transparency;
  if (transparency && typeof transparency === "object") {
    const transparencyRecord = transparency as Record<string, unknown>;
    const entries = Array.isArray(transparencyRecord.entries)
      ? (transparencyRecord.entries as TransparencyEntry[])
      : [];

    if (
      transparencyRecord.summary &&
      typeof transparencyRecord.summary === "object"
    ) {
      const summary = transparencyRecord.summary as Record<string, unknown>;
      if ("usoPersonal" in summary && !("dineroRestanteGuardado" in summary)) {
        next.transparency = {
          ...transparencyRecord,
          summary: {
            totalRecaudado: Number(summary.totalRecaudado) || 0,
            gastadoAyudasCalle: Number(summary.gastadoAyudasCalle) || 0,
            dineroRestanteGuardado: Number(summary.usoPersonal) || 0,
          },
        };
      }
    }

    const normalizedTransparency = (next.transparency ??
      transparencyRecord) as Record<string, unknown>;
    const normalizedEntries = Array.isArray(normalizedTransparency.entries)
      ? (normalizedTransparency.entries as TransparencyEntry[])
      : entries;

    if (!normalizedTransparency.summary && normalizedEntries.length > 0) {
      const calculated = calculateTransparencySummary(normalizedEntries);
      next.transparency = {
        ...normalizedTransparency,
        summary: {
          totalRecaudado: calculated.totalRecaudado,
          gastadoAyudasCalle: calculated.gastadoAyudasCalle,
          dineroRestanteGuardado: 0,
        },
      };
    }
  }

  return next;
}

export async function readSiteConfigFromFirestore(): Promise<SiteConfigRecord | null> {
  if (!isFirebaseAdminConfigured()) return null;

  const snap = await (
    await getAdminFirestore()
  )
    .doc(SITE_CONFIG_DOC_PATH)
    .get();
  if (!snap.exists) return null;

  const data = snap.data();
  if (!data) return null;

  const parsed = siteConfigSchema.safeParse(normalizeSiteConfigData(data));
  if (!parsed.success) return null;

  return {
    ...parsed.data,
    updatedAt: typeof data.updatedAt === "string" ? data.updatedAt : undefined,
    updatedBy: typeof data.updatedBy === "string" ? data.updatedBy : undefined,
  };
}

export async function writeSiteConfigToFirestore(
  config: SiteConfig,
  admin: { uid: string; email: string },
): Promise<SiteConfigRecord> {
  const record: SiteConfigRecord = {
    ...config,
    updatedAt: new Date().toISOString(),
    updatedBy: admin.email || admin.uid,
  };

  await (await getAdminFirestore()).doc(SITE_CONFIG_DOC_PATH).set(record);
  return record;
}
