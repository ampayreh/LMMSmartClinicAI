import { describe, expect, it } from "vitest";
import { readSiteLanguage, siteLanguageCookie } from "./siteLanguagePreference";
import { LMM_SERVICES } from "./lmmServices";
describe("website language preference", () => {
  it("uses English before a visitor chooses", () => expect(readSiteLanguage("")).toBe("en"));
  it("remembers Luganda from its own cookie", () => expect(readSiteLanguage("other=1; lmm-language=lg; next=2")).toBe("lg"));
  it("does not use the assistant language or an unsupported choice", () => expect(readSiteLanguage("chat-language=lg; lmm-language=fr")).toBe("en"));
  it("saves the choice for future page visits", () => expect(siteLanguageCookie("lg")).toBe("lmm-language=lg; Path=/; Max-Age=31536000; SameSite=Lax"));
});
describe("clinic service list", () => {
  it("lists exactly the nine services supplied by the clinic", () => expect(LMM_SERVICES.map(s => s.title)).toEqual(["Laboratory", "Delivery", "Antenatal care", "Immunisation", "Drug sales (pharmacy)", "Post-abortion care", "Treatment / OPD", "Ultrasound scan", "Family planning"]));
  it("keeps post-abortion care neutral with its own brand icon", () => expect(LMM_SERVICES.find(s => s.title === "Post-abortion care")?.icon).toBe("post-abortion-care"));
});
