export const siteOrigin = "https://yorchi.github.io";

export function canonicalUrl(pathname: string) {
  return new URL(pathname, siteOrigin).href;
}
