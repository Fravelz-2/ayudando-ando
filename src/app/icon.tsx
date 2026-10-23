import { renderAyudandoAndoLogoIcon } from "@/lib/brand/logo-icon-render";

export const size = {
  width: 32,
  height: 32,
};

export const contentType = "image/png";

export default async function Icon() {
  return renderAyudandoAndoLogoIcon(32);
}
