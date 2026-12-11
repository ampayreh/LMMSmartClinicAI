export type SiteLanguage = "en" | "lg";
export function readSiteLanguage(cookie: string): SiteLanguage {
  return /(?:^|;\s*)lmm-language=lg(?:;|$)/.test(cookie) ? "lg" : "en";
}
export function siteLanguageCookie(language: SiteLanguage): string {
  return `lmm-language=${language}; Path=/; Max-Age=31536000; SameSite=Lax`;
}
