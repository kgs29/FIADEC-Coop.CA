import { describe, expect, it } from "vitest";
import { isChristmasPeriod } from "./ChristmasEffects";

describe("isChristmasPeriod", () => {
  it("activates on December 1", () => {
    expect(isChristmasPeriod(new Date(2026, 11, 1, 0, 0))).toBe(true);
  });

  it("stays active through December 31", () => {
    expect(isChristmasPeriod(new Date(2026, 11, 31, 23, 59))).toBe(true);
  });

  it("is inactive before December", () => {
    expect(isChristmasPeriod(new Date(2026, 10, 30, 23, 59))).toBe(false);
  });

  it("turns off automatically on January 1", () => {
    expect(isChristmasPeriod(new Date(2027, 0, 1, 0, 0))).toBe(false);
  });
});
