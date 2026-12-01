import { describe, expect, it } from "vitest";
import { ringGeometry } from "../src/progress-ring/ring-geometry";

describe("ringGeometry", () => {
  it("keeps the stroke inside the box", () => {
    expect(ringGeometry(50, 84, 8).radius).toBe(38);
  });

  it("leaves the part of the circle that is not done as the dash offset", () => {
    const { circumference, dashOffset } = ringGeometry(60, 84, 8);
    expect(dashOffset).toBeCloseTo(circumference * 0.4);
  });

  it("clamps values outside 0 to 100", () => {
    expect(ringGeometry(140, 84, 8).dashOffset).toBe(0);
    expect(ringGeometry(-5, 84, 8).percent).toBe(0);
  });

  it("treats a missing number as zero", () => {
    expect(ringGeometry(Number.NaN, 84, 8).percent).toBe(0);
  });
});
