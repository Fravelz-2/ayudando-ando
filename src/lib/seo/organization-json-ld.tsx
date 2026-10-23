import { getSiteUrl, SITE_DESCRIPTION, SITE_NAME } from "@/lib/site";
import { getSiteConfig } from "@/lib/site-config/get-site-config";

export async function OrganizationJsonLd() {
  const { social } = await getSiteConfig();
  const sameAs = Object.values(social).filter(Boolean);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: SITE_NAME,
    description: SITE_DESCRIPTION,
    url: getSiteUrl(),
    ...(sameAs.length > 0 ? { sameAs } : {}),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}
