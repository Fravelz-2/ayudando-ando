import { NextResponse } from "next/server";

import {
  ADMIN_SESSION_COOKIE,
  SESSION_MAX_AGE_MS,
} from "@/lib/firebase/constants";
import {
  createAdminSessionCookie,
  getVerifiedAdminFromCookies,
  verifyIdTokenForAdmin,
} from "@/lib/firebase/server-auth";
import { isAdminAuthConfigured } from "@/lib/firebase/config";

export const runtime = "nodejs";

function sessionCookieOptions() {
  return {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax" as const,
    maxAge: SESSION_MAX_AGE_MS / 1000,
    path: "/",
  };
}

export async function GET() {
  if (!isAdminAuthConfigured()) {
    return NextResponse.json({ authenticated: false }, { status: 503 });
  }

  const admin = await getVerifiedAdminFromCookies();
  if (!admin) {
    return NextResponse.json({ authenticated: false });
  }

  return NextResponse.json({ authenticated: true, email: admin.email });
}

export async function POST(request: Request) {
  if (!isAdminAuthConfigured()) {
    return NextResponse.json(
      { error: "Firebase admin no configurado" },
      { status: 503 },
    );
  }

  let body: { idToken?: string };
  try {
    body = (await request.json()) as { idToken?: string };
  } catch {
    return NextResponse.json({ error: "Solicitud inválida" }, { status: 400 });
  }

  if (!body.idToken) {
    return NextResponse.json({ error: "Token requerido" }, { status: 400 });
  }

  const admin = await verifyIdTokenForAdmin(body.idToken);
  if (!admin) {
    return NextResponse.json({ error: "No autorizado" }, { status: 403 });
  }

  const sessionCookie = await createAdminSessionCookie(body.idToken);
  const response = NextResponse.json({ ok: true, email: admin.email });
  response.cookies.set(
    ADMIN_SESSION_COOKIE,
    sessionCookie,
    sessionCookieOptions(),
  );
  return response;
}

export async function DELETE() {
  const response = NextResponse.json({ ok: true });
  response.cookies.set(ADMIN_SESSION_COOKIE, "", {
    ...sessionCookieOptions(),
    maxAge: 0,
  });
  return response;
}
