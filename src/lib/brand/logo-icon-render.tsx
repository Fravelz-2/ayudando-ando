import { ImageResponse } from "next/og";

import { getAyudandoAndoLogoDataUrl } from "@/lib/brand/logo-asset.server";

export async function renderAyudandoAndoLogoIcon(size: number) {
  const logoSrc = await getAyudandoAndoLogoDataUrl();

  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "transparent",
      }}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={logoSrc}
        alt=""
        width={size}
        height={size}
        style={{ objectFit: "contain" }}
      />
    </div>,
    { width: size, height: size },
  );
}
