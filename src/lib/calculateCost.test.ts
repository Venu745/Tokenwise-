import { describe, it, expect } from "vitest";
import { calculateCost } from "./calculateCost";

describe("AI Cost Calculator", () => {
  it("calculates monthly AI costs correctly", () => {
    const result = calculateCost(
      100000,
      2000,
      500,
      2,
      8
    );

    expect(result.inputCost).toBe(400);
    expect(result.outputCost).toBe(400);
    expect(result.totalCost).toBe(800);
  });

  it("returns zero when requests are zero", () => {
    const result = calculateCost(
      0, 2000, 500, 2, 8
    );

    expect(result.totalCost).toBe(0);
  });
});