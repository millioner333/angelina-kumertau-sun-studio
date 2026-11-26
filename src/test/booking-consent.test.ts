import { describe, expect, it } from "vitest";
import { bookingSchema, BOOKING_CONSENT_VERSION } from "@/lib/booking-consent";

const request = { name: "Проверка", phone: "+79270000000", lang: "ru", consentVersion: BOOKING_CONSENT_VERSION };
describe("Booking purpose consent", () => {
  it("rejects an unchecked consent", () => {
    expect(bookingSchema.safeParse({ ...request, consent: false }).success).toBe(false);
  });
  it("rejects missing consent", () => {
    expect(bookingSchema.safeParse(request).success).toBe(false);
  });
  it("accepts explicit consent for the current version", () => {
    expect(bookingSchema.parse({ ...request, consent: true }).consent).toBe(true);
  });
});