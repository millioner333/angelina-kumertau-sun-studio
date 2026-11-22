import { describe, it, expect } from "vitest";
import { checkCaptcha, newCaptcha } from "@/lib/captcha";

describe("captcha", () => {
  it("accepts the correct sum", () => expect(checkCaptcha({ a: 3, b: 4 }, " 7 ")).toBe(true));
  it("rejects a wrong sum", () => expect(checkCaptcha({ a: 3, b: 4 }, "8")).toBe(false));
  it("rejects empty input", () => expect(checkCaptcha({ a: 0, b: 0 }, "")).toBe(false));
  it("numbers stay between 1 and 9", () => {
    expect(newCaptcha(() => 0)).toEqual({ a: 1, b: 1 });
    expect(newCaptcha(() => 0.999)).toEqual({ a: 9, b: 9 });
  });
});
