export type SiteLanguage = "en" | "lg";
/** localStorage key for the website language; separate from the assistant's own language choice. */
export const SITE_LANGUAGE_KEY = "lmm-lang";
/** English unless the visitor saved Luganda. */
export function readSiteLanguage(stored: string | null | undefined): SiteLanguage {
  return stored === "lg" ? "lg" : "en";
}
