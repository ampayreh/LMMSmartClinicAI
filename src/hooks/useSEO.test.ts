import { describe, expect, it } from "vitest";
import { shareImageUrl } from "./useSEO";

describe("social sharing images", () => {
  it("uses the current branded homepage capture", () => {
    expect(shareImageUrl("/")).toBe("https://lyndamichellemed.com/share/home.jpg");
  });

  it("gives each service its own capture instead of the homepage image", () => {
    const laboratory = shareImageUrl("/services/laboratory");
    const delivery = shareImageUrl("/services/delivery");

    expect(laboratory).toBe("https://lyndamichellemed.com/share/services/laboratory.jpg");
    expect(delivery).toBe("https://lyndamichellemed.com/share/services/delivery.jpg");
    expect(laboratory).not.toBe(shareImageUrl("/"));
    expect(delivery).not.toBe(laboratory);
  });

  it("normalises trailing slashes before selecting a capture", () => {
    expect(shareImageUrl("/about/")).toBe("https://lyndamichellemed.com/share/about.jpg");
  });

  it("uses a dedicated not-found capture for unknown routes", () => {
    expect(shareImageUrl("/missing-page")).toBe("https://lyndamichellemed.com/share/not-found.jpg");
  });
});
