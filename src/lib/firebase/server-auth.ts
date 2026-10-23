import { cookies } from "next/headers";
import type { DecodedIdToken } from "firebase-admin/auth";

import { getAdminAuth } from "@/lib/firebase/admin";
import { ADMIN_SESSION_COOKIE } from "@/lib/firebase/constants";
import { getAdminUid, isFirebaseAdminConfigured } from "@/lib/firebase/config";

export type VerifiedAdminSession = {
  uid: string;
  email: string;
};

function isAllowedAdmin(decoded: DecodedIdToken): boolean {
  const adminUid = getAdminUid();
  return Boolean(adminUid && decoded.uid === adminUid);
}

export async function verifyIdTokenForAdmin(
  idToken: string,
): Promise<VerifiedAdminSession | null> {
  if (!isFirebaseAdminConfigured()) return null;

  try {
    const decoded = await (await getAdminAuth()).verifyIdToken(idToken);
    if (!isAllowedAdmin(decoded)) return null;

    return {
      uid: decoded.uid,
      email: decoded.email ?? "",
    };
  } catch {
    return null;
  }
}

async function verifySessionCookie(
  sessionCookie: string,
): Promise<VerifiedAdminSession | null> {
  if (!isFirebaseAdminConfigured()) return null;

  try {
    const decoded = await (
      await getAdminAuth()
    ).verifySessionCookie(sessionCookie, true);
    if (!isAllowedAdmin(decoded)) return null;

    return {
      uid: decoded.uid,
      email: decoded.email ?? "",
    };
  } catch {
    return null;
  }
}

export async function getVerifiedAdminFromCookies(): Promise<VerifiedAdminSession | null> {
  const cookieStore = await cookies();
  const session = cookieStore.get(ADMIN_SESSION_COOKIE)?.value;
  if (!session) return null;
  return verifySessionCookie(session);
}

export async function getVerifiedAdminFromRequest(
  request: Request,
): Promise<VerifiedAdminSession | null> {
  const cookieStore = await cookies();
  const session = cookieStore.get(ADMIN_SESSION_COOKIE)?.value;
  if (session) {
    const fromCookie = await verifySessionCookie(session);
    if (fromCookie) return fromCookie;
  }

  const header = request.headers.get("authorization");
  if (!header?.startsWith("Bearer ")) return null;

  const token = header.slice("Bearer ".length).trim();
  if (!token) return null;

  return verifyIdTokenForAdmin(token);
}

export async function createAdminSessionCookie(
  idToken: string,
): Promise<string> {
  const { SESSION_MAX_AGE_MS } = await import("@/lib/firebase/constants");
  return (await getAdminAuth()).createSessionCookie(idToken, {
    expiresIn: SESSION_MAX_AGE_MS,
  });
}
