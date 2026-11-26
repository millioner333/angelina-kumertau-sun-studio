import { beforeEach, describe, expect, it, vi } from "vitest";
import { canTrack, needsAnswer, readChoice, saveChoices } from "@/lib/consent";

beforeEach(() => {
  localStorage.clear();
  Object.defineProperty(window, "consentAskEverywhere", { value: true, configurable: true });
  Object.defineProperty(navigator, "globalPrivacyControl", { value: false, configurable: true });
});
describe("Separate cookie purposes", () => {
  it("waits for permission from every visitor", async () => {
    expect(await canTrack("analytics")).toBe(false);
    expect(await needsAnswer(["analytics", "advertising"])).toBe(true);
  });
  it("does not substitute analytics consent for marketing consent", async () => {
    saveChoices({ analytics: "granted", advertising: "denied" });
    expect(await canTrack("analytics")).toBe(true);
    expect(await canTrack("advertising")).toBe(false);
  });
  it("keeps rejection separate and revocable", async () => {
    saveChoices({ analytics: "denied", advertising: "denied" });
    expect(await canTrack("analytics")).toBe(false);
    saveChoices({ analytics: "granted" });
    expect(readChoice("analytics")).toBe("granted");
    expect(readChoice("advertising")).toBe("denied");
  });
  it("honours the browser privacy signal over acceptance", async () => {
    saveChoices({ analytics: "granted", advertising: "granted" });
    Object.defineProperty(navigator, "globalPrivacyControl", { value: true, configurable: true });
    expect(await canTrack("analytics")).toBe(false);
    expect(await canTrack("advertising")).toBe(false);
    expect(await needsAnswer(["analytics", "advertising"])).toBe(false);
  });
  it("asks again after a refusal expires without enabling tracking", async () => {
    vi.useFakeTimers();
    try {
      saveChoices({ analytics: "denied", advertising: "denied" });
      vi.setSystemTime(Date.now() + 183 * 86400000);
      expect(await needsAnswer(["analytics", "advertising"])).toBe(true);
      expect(await canTrack("analytics")).toBe(false);
    } finally { vi.useRealTimers(); }
  });
});