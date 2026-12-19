import { describe, expect, it } from "vitest";
import { RETIRED_ROUTES } from "./retiredRoutes";
import { LMM_SERVICES } from "./lmmServices";

describe("old page addresses", () => {
  it("sends the old maternal health page to antenatal care", () => expect(RETIRED_ROUTES["/services/maternal-health"]).toBe("/services/antenatal-care"));
  it("sends the old lab and diagnostics page to laboratory", () => expect(RETIRED_ROUTES["/services/lab-diagnostics"]).toBe("/services/laboratory"));
  it("sends services that are not offered to the services list", () => {
    for (const path of ["/services/minor-surgery", "/services/home-based-care", "/services/community-health"]) expect(RETIRED_ROUTES[path]).toBe("/services");
  });
  it("lands every old address on a page that exists", () => {
    const live = new Set(["/services", ...LMM_SERVICES.map(s => `/services/${s.slug}`)]);
    for (const target of Object.values(RETIRED_ROUTES)) expect(live.has(target)).toBe(true);
  });
  it("keeps service pages from linking to an old address", () => {
    for (const service of LMM_SERVICES) expect(RETIRED_ROUTES[service.related]).toBeUndefined();
  });
});
