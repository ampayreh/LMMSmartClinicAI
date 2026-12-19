import { describe, expect, it } from "vitest";
import { readSiteLanguage, SITE_LANGUAGE_KEY } from "./siteLanguagePreference";
import { LMM_SERVICES } from "./lmmServices";
describe("website language preference", () => {
  it("uses English before a visitor chooses", () => expect(readSiteLanguage(null)).toBe("en"));
  it("opens in Luganda when the visitor saved it", () => expect(readSiteLanguage("lg")).toBe("lg"));
  it("opens in English when the visitor saved it", () => expect(readSiteLanguage("en")).toBe("en"));
  it("falls back to English for an unsupported choice", () => expect(readSiteLanguage("fr")).toBe("en"));
  it("saves the choice under the lmm-lang key", () => expect(SITE_LANGUAGE_KEY).toBe("lmm-lang"));
});
describe("clinic service list", () => {
  it("lists exactly the nine services supplied by the clinic", () => expect(LMM_SERVICES.map(s => s.title)).toEqual(["Laboratory", "Delivery", "Antenatal care", "Immunisation", "Drug sales (pharmacy)", "Post-abortion care", "Treatment / OPD", "Ultrasound scan", "Family planning"]));
  it("keeps post-abortion care neutral with its own brand icon", () => expect(LMM_SERVICES.find(s => s.title === "Post-abortion care")?.icon).toBe("post-abortion-care"));
});
