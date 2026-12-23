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

export const env = {
  siteUrl: webUrl(process.env.NEXT_PUBLIC_SITE_URL)?.origin ?? (process.env.NODE_ENV === "production" ? "https://lavajato-paraiso.vercel.app" : "http://localhost:3000"),
} as const;
