import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { lugandaDraft } from "./lugandaDraft";
import { readSiteLanguage, siteLanguageCookie, type SiteLanguage } from "./siteLanguagePreference";
const SiteLanguageContext = createContext<{language: SiteLanguage; setLanguage: (language: SiteLanguage) => void; t: (english: string) => string}>({ language: "en", setLanguage: () => {}, t: text => text });
export function SiteLanguageProvider({ children }: { children: ReactNode }) {
  const [language, updateLanguage] = useState<SiteLanguage>(() => { try { return readSiteLanguage(document.cookie); } catch { return "en"; } });
  const setLanguage = (choice: SiteLanguage) => { updateLanguage(choice); try { document.cookie = siteLanguageCookie(choice); } catch { /* The choice still works when cookies are disabled. */ } };
  useEffect(() => { document.documentElement.lang = language; }, [language]);
  const t = (english: string) => language === "lg" ? (lugandaDraft[english.replace(/\s+/g, " ").trim()] || english) : english;
  return <SiteLanguageContext.Provider value={{language, setLanguage, t}}>{children}</SiteLanguageContext.Provider>;
}
export const useSiteLanguage = () => useContext(SiteLanguageContext);
