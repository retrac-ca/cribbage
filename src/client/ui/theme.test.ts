import { describe, expect, it } from "vitest";
import { nextThemePreference, resolveTheme } from "./theme";

describe("theme preferences", () => {
  it("follows either system color preference in System mode", () => {
    expect(resolveTheme("system", false)).toBe("day");
    expect(resolveTheme("system", true)).toBe("night");
  });

  it("keeps explicit preferences independent from the system", () => {
    expect(resolveTheme("day", true)).toBe("day");
    expect(resolveTheme("night", false)).toBe("night");
  });

  it("cycles through System, Day, and Night", () => {
    expect(nextThemePreference("system")).toBe("day");
    expect(nextThemePreference("day")).toBe("night");
    expect(nextThemePreference("night")).toBe("system");
  });
});
