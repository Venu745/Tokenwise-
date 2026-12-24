

import { describe, it, expect } from "vitest";
import {
  calculateCost,
  MODEL_PRICING,
  DEFAULT_OPTIMIZATION_SETTINGS,
  type WorkloadInput,
} from "./calculateCost";

describe("AI Cost Calculator", () => {
  it("calculates monthly AI costs correctly", () => {
    const model = Object.keys(MODEL_PRICING)[0];

    if (!model) {
      throw new Error("No model pricing configured for tests.");
    }

    const workload: WorkloadInput = {
      model,
      requestsPerMonth: 100000,
      inputTokens: 2000,
      outputTokens: 500,
      repeatedPrompt: 0,
      batchRequests: 0,
    };

    const settings = {
      ...DEFAULT_OPTIMIZATION_SETTINGS,
      cacheSavingsRate: 0,
      batchSavingsRate: 0,
      routingShare: 0,
      routingSavingsRate: 0,
      meterlineEligibleShare: 0,
      meterlineDiscount: 0,
    };

    const result = calculateCost(workload, settings);

    expect(result.currentMonthlyCost).toBeGreaterThan(0);
    expect(result.finalMonthlyCost).toBe(
      result.currentMonthlyCost
    );
    expect(result.totalSavings).toBe(0);
    expect(result.savingsPercentage).toBe(0);
  });

  it("returns zero costs when requests are zero", () => {
    const model = Object.keys(MODEL_PRICING)[0];

    if (!model) {
      throw new Error("No model pricing configured for tests.");
    }

    const workload: WorkloadInput = {
      model,
      requestsPerMonth: 0,
      inputTokens: 2000,
      outputTokens: 500,
      repeatedPrompt: 0,
      batchRequests: 0,
    };

    const result = calculateCost(workload);

    expect(result.currentMonthlyCost).toBe(0);
    expect(result.finalMonthlyCost).toBe(0);
    expect(result.totalSavings).toBe(0);
  });

  it("rejects invalid workload values", () => {
    const workload: WorkloadInput = {
      model: "unknown-model",
      requestsPerMonth: -1,
      inputTokens: 2000,
      outputTokens: 500,
      repeatedPrompt: 0,
      batchRequests: 0,
    };

    expect(() => calculateCost(workload)).toThrow(
      "Please enter valid workload details."
    );
  });
});
