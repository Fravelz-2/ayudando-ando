import { z } from "zod";

function isHttpUrl(value: string): boolean {
  try {
    const url = new URL(value);
    return url.protocol === "http:" || url.protocol === "https:";
  } catch {
    return false;
  }
}

/** Cadena vacía o URL http(s) válida. */
export const optionalHttpUrlSchema = z
  .string()
  .refine((value) => value === "" || isHttpUrl(value), {
    message: "Must be empty or a valid http(s) URL",
  });

/** URL http(s) obligatoria. */
export const httpUrlSchema = z
  .string()
  .min(1, "URL is required")
  .refine(isHttpUrl, { message: "Must be a valid http(s) URL" });
