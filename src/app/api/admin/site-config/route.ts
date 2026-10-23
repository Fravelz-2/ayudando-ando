import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";

import { getDefaultSiteConfig } from "@/lib/site-config/defaults";
import {
  readSiteConfigFromFirestore,
  writeSiteConfigToFirestore,
} from "@/lib/site-config/repository";
import { siteConfigSchema } from "@/lib/site-config/types";
import { withAutoLastUpdateIfMoneyChanged } from "@/lib/transparency/auto-last-update";
import { getVerifiedAdminFromRequest } from "@/lib/firebase/server-auth";
import { isAdminAuthConfigured } from "@/lib/firebase/config";

export const runtime = "nodejs";

export async function GET(request: Request) {
  const admin = await getVerifiedAdminFromRequest(request);
  if (!admin) {
    return NextResponse.json({ error: "No autorizado" }, { status: 401 });
  }

  const record = await readSiteConfigFromFirestore();
  const config = record
    ? {
        donations: record.donations,
        social: record.social,
        transparency: record.transparency,
      }
    : getDefaultSiteConfig();

  return NextResponse.json({
    config,
    source: record ? "firestore" : "defaults",
    updatedAt: record?.updatedAt ?? null,
    updatedBy: record?.updatedBy ?? null,
  });
}

export async function PUT(request: Request) {
  if (!isAdminAuthConfigured()) {
    return NextResponse.json(
      { error: "Firebase admin no configurado" },
      { status: 503 },
    );
  }

  const admin = await getVerifiedAdminFromRequest(request);
  if (!admin) {
    return NextResponse.json({ error: "No autorizado" }, { status: 401 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "JSON inválido" }, { status: 400 });
  }

  const parsed = siteConfigSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Datos inválidos", details: parsed.error.flatten() },
      { status: 400 },
    );
  }

  try {
    const existing = await readSiteConfigFromFirestore();
    const beforeTransparency =
      existing?.transparency ?? getDefaultSiteConfig().transparency;
    const configToSave: typeof parsed.data = {
      ...parsed.data,
      transparency: withAutoLastUpdateIfMoneyChanged(
        beforeTransparency,
        parsed.data.transparency,
      ),
    };

    const saved = await writeSiteConfigToFirestore(configToSave, admin);
    revalidatePath("/donar");
    revalidatePath("/transparencia");
    revalidatePath("/");
    return NextResponse.json({ ok: true, config: saved });
  } catch (error) {
    console.error("[site-config] save failed", error);
    return NextResponse.json(
      { error: "No se pudo guardar en Firestore" },
      { status: 500 },
    );
  }
}

export async function POST(request: Request) {
  if (!isAdminAuthConfigured()) {
    return NextResponse.json(
      { error: "Firebase admin no configurado" },
      { status: 503 },
    );
  }

  const admin = await getVerifiedAdminFromRequest(request);
  if (!admin) {
    return NextResponse.json({ error: "No autorizado" }, { status: 401 });
  }

  let body: { confirm?: boolean };
  try {
    body = (await request.json()) as { confirm?: boolean };
  } catch {
    return NextResponse.json(
      { error: "Debes enviar { confirm: true } para restablecer" },
      { status: 400 },
    );
  }

  if (body.confirm !== true) {
    return NextResponse.json(
      { error: "Debes enviar { confirm: true } para restablecer" },
      { status: 400 },
    );
  }

  const defaults = getDefaultSiteConfig();
  const saved = await writeSiteConfigToFirestore(defaults, admin);
  return NextResponse.json({ ok: true, config: saved });
}
