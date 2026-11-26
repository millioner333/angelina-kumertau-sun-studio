import { z } from "zod";

export const BOOKING_CONSENT_VERSION = "2026-11-26";
export const bookingSchema = z.object({
  name: z.string().trim().min(1).max(80),
  phone: z.string().trim().min(3).max(20),
  lang: z.enum(["ru", "en"]),
  consent: z.literal(true),
  consentVersion: z.literal(BOOKING_CONSENT_VERSION),
});