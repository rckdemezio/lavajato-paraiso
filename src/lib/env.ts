import { business } from "../data/paraiso.ts";

/** O Next incorpora NEXT_PUBLIC_* no build. Só aceitamos destinos web sem credenciais. */
function webUrl(value?: string) {
  try {
    const url = new URL(value ?? "");
    if (url.username || url.password) return;
    if (url.protocol === "https:" || (url.protocol === "http:" && url.hostname === "localhost")) return url;
  } catch {
    return undefined;
  }
}

const maps = webUrl(process.env.NEXT_PUBLIC_MAPS_URL);
const number = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "";

export const env = {
  whatsappNumber: /^55[1-9]\d\d{8,9}$/.test(number) ? number : business.number,
  mapsUrl: maps && /^(?:(?:maps\.|www\.)?google\.com(?:\.br)?|maps\.app\.goo\.gl|goo\.gl)$/.test(maps.hostname)
    ? maps.href : `https://maps.google.com/?q=${encodeURIComponent(business.address)}`,
  siteUrl: webUrl(process.env.NEXT_PUBLIC_SITE_URL)?.origin ?? (process.env.NODE_ENV === "production" ? "https://lavajato-paraiso.vercel.app" : "http://localhost:3000"),
} as const;
