import { describe, expect, it } from "vitest";
import { CLINIC_CONTACTS, OPENING_HOURS, PAYMENT_METHODS } from "./clinicInfo";
describe("clinic facts", () => {
  it("opens every day from 8 am to 10 pm", () => { expect(OPENING_HOURS).toBe("Every day, 8:00 am to 10:00 pm"); });
  it("accepts cash, MTN Mobile Money and Airtel Money", () => { expect(PAYMENT_METHODS).toEqual(["cash", "MTN Mobile Money", "Airtel Money"]); });
  it("routes the 24-hour WhatsApp assistant to 704179650", () => { expect(CLINIC_CONTACTS.assistant).toEqual({ label: "WhatsApp assistant (24 hours)", number: "+256 704 179 650", href: "https://wa.me/256704179650" }); });
  it("routes front desk calls to 741008049", () => { expect(CLINIC_CONTACTS.frontDesk.number).toBe("+256 741 008 049"); expect(CLINIC_CONTACTS.frontDesk.href).toBe("tel:+256741008049"); });
  it("routes emergency calls to 772590967", () => { expect(CLINIC_CONTACTS.emergencies.number).toBe("+256 772 590 967"); expect(CLINIC_CONTACTS.emergencies.href).toBe("tel:+256772590967"); });
});
