import { describe, expect, it } from "vitest";
import { readSiteLanguage, SITE_LANGUAGE_KEY } from "./siteLanguagePreference";
import { LMM_SERVICES } from "./lmmServices";
import { lugandaDraft } from "./lugandaDraft";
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
describe("Luganda draft coverage", () => {
  it("has a Luganda draft for every service title, description, introduction and detail", () => {
    const english = LMM_SERVICES.flatMap(s => [s.title, s.desc, s.intro, s.relatedLabel, ...s.details]);
    expect(english.filter(text => !lugandaDraft[text])).toEqual([]);
  });
  it("has a Luganda draft for the headings of the Impact, Careers, FAQ, Future Hospital, Privacy and Terms pages", () => {
    const headings = ["Impact & Partnerships", "Work With Us", "Frequently Asked Questions", "Building the Future of Community Healthcare", "Privacy Policy", "Terms of Use"];
    expect(headings.filter(text => !lugandaDraft[text])).toEqual([]);
  });
  it("keeps the labelled front desk number unchanged inside Luganda answers", () => {
    expect(lugandaDraft["Can I reach you on WhatsApp?"]).toBeTruthy();
    expect(lugandaDraft["Yes. Contact our Front desk (call or WhatsApp): +256 741 008 049 for enquiries, directions or help preparing for your visit."]).toContain("+256 741 008 049");
  });
});
