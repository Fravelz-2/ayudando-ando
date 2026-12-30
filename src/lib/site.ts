export function getSiteUrl(): string {
  const fromEnv = process.env.NEXT_PUBLIC_SITE_URL;
  if (fromEnv) {
    return fromEnv.replace(/\/$/, "");
  }

  const vercelProduction = process.env.VERCEL_PROJECT_PRODUCTION_URL;
  if (vercelProduction) {
    return `https://${vercelProduction}`.replace(/\/$/, "");
  }

  const vercelUrl = process.env.VERCEL_URL;
  if (vercelUrl) {
    return `https://${vercelUrl}`.replace(/\/$/, "");
  }

  if (process.env.NODE_ENV === "development") {
    return "http://localhost:3000";
  }

  return "https://ayudando-ando-beta.vercel.app";
}

export const SITE_NAME = "Ayudando-Ando";

export const SITE_TAGLINE = "Ayuda real en calle, transparencia brutal";

export const SITE_DESCRIPTION =
  "Proyecto social de ayuda en la calle. Publicamos cuánto se recauda y en qué se gasta.";
