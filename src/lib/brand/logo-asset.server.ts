import { readFile } from "node:fs/promises";
import path from "node:path";

let logoDataUrl: string | null = null;

export async function getAyudandoAndoLogoDataUrl(): Promise<string> {
  if (logoDataUrl) return logoDataUrl;

  const filePath = path.join(
    process.cwd(),
    "src/assets/logo-ayudando-ando.png",
  );
  const buffer = await readFile(filePath);
  logoDataUrl = `data:image/png;base64,${buffer.toString("base64")}`;
  return logoDataUrl;
}
