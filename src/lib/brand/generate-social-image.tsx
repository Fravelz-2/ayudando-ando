import { ImageResponse } from "next/og";

import { getAyudandoAndoLogoDataUrl } from "@/lib/brand/logo-asset.server";
import { SITE_DESCRIPTION, SITE_NAME, SITE_TAGLINE } from "@/lib/site";

export const SOCIAL_IMAGE_SIZE = {
  width: 1200,
  height: 630,
} as const;

export const SOCIAL_IMAGE_ALT = `${SITE_NAME} — ${SITE_TAGLINE}`;

export async function generateSocialImage() {
  const logoSrc = await getAyudandoAndoLogoDataUrl();

  return new ImageResponse(
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        width: "100%",
        height: "100%",
        background:
          "linear-gradient(145deg, #1a0a0c 0%, #0a0a0a 45%, #141414 100%)",
        color: "#fafafa",
        fontFamily: "system-ui, sans-serif",
      }}
    >
      <div
        style={{
          display: "flex",
          height: 6,
          width: "100%",
          background: "#ce1126",
        }}
      />

      <div
        style={{
          display: "flex",
          flex: 1,
          alignItems: "center",
          justifyContent: "space-between",
          padding: "48px 64px",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 40,
            maxWidth: 820,
          }}
        >
          <div
            style={{
              display: "flex",
              borderRadius: 20,
              overflow: "hidden",
              boxShadow: "0 24px 60px rgba(206, 17, 38, 0.25)",
            }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={logoSrc}
              alt=""
              width={180}
              height={180}
              style={{ objectFit: "contain" }}
            />
          </div>

          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: 18,
            }}
          >
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: 10,
              }}
            >
              <div
                style={{
                  fontSize: 56,
                  fontWeight: 700,
                  lineHeight: 1.05,
                  letterSpacing: -1.5,
                }}
              >
                {SITE_NAME}
              </div>
              <div
                style={{
                  fontSize: 30,
                  fontWeight: 600,
                  color: "#ef4444",
                  lineHeight: 1.15,
                  maxWidth: 620,
                }}
              >
                {SITE_TAGLINE}
              </div>
            </div>

            <div
              style={{
                fontSize: 24,
                lineHeight: 1.45,
                color: "#a3a3a3",
                maxWidth: 580,
              }}
            >
              {SITE_DESCRIPTION}
            </div>
          </div>
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "flex-end",
            gap: 14,
            fontSize: 22,
            fontWeight: 600,
            color: "#ef4444",
          }}
        >
          <span>Ayuda en calle</span>
          <span>Donaciones públicas</span>
          <span>Transparencia total</span>
        </div>
      </div>
    </div>,
    SOCIAL_IMAGE_SIZE,
  );
}
