import { describe, expect, it } from "vitest";
import { HERO_VIDEO } from "@/lib/media";

describe("Studio animation delivery", () => {
  it("uses the local site file rather than an external animation URL", () => {
    expect(HERO_VIDEO).toBe("/media/angelina-studio-loop.mp4");
    expect(new URL(HERO_VIDEO, "https://studio.example").origin).toBe("https://studio.example");
  });
});