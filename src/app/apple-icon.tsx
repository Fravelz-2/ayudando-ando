import { renderAyudandoAndoLogoIcon } from "@/lib/brand/logo-icon-render";

export const size = {
  width: 180,
  height: 180,
};

export const contentType = "image/png";

export default async function AppleIcon() {
  return renderAyudandoAndoLogoIcon(180);
}
