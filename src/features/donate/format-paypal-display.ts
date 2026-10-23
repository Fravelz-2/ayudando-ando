/** Texto corto para mostrar un enlace PayPal (paypal.me/usuario). */
export function formatPaypalDisplay(url: string): string {
  try {
    const parsed = new URL(url);
    const host = parsed.hostname.replace(/^www\./, "");
    const segments = parsed.pathname.split("/").filter(Boolean);

    if (host === "paypal.me" && segments[0]) {
      return `paypal.me/${segments[0]}`;
    }

    const paypalMeIndex = segments.indexOf("paypalme");
    if (
      host.endsWith("paypal.com") &&
      paypalMeIndex !== -1 &&
      segments[paypalMeIndex + 1]
    ) {
      return `paypal.me/${segments[paypalMeIndex + 1]}`;
    }

    return host + (segments[0] ? `/${segments[0]}` : "");
  } catch {
    return url;
  }
}
