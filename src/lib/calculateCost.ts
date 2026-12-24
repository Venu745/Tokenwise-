
export interface ModelPricing {
  inputPricePerMillion: number;
  outputPricePerMillion: number;
}

export interface WorkloadInput {
  model: string;
  cheaperModel?: string;

  requestsPerMonth: number;
  inputTokens: number;
  outputTokens: number;

  repeatedPrompt: number; // 0–100
  batchRequests: number;  // 0–100
}

export interface OptimizationSettings {
  cacheSavingsRate: number; // Savings on eligible repeated input tokens
  batchSavingsRate: number; // Savings on eligible batch workload
  routingShare: number;     // Percentage routed to cheaper models
  routingSavingsRate: number;
  meterlineEligibleShare: number;
  meterlineDiscount: number;
}

export interface CostBreakdown {
  currentMonthlyCost: number;
  modelDowngradeSavings: number;
  cachingSavings: number;
  batchSavings: number;
  routingSavings: number;
  meterlineSavings: number;
  finalMonthlyCost: number;
  totalSavings: number;
  savingsPercentage: number;
}

export const MODEL_PRICING: Record<string, ModelPricing> = {
  /*
    Add verified model prices here.
    Prices are USD per 1 million tokens.

    Example structure (not actual pricing):

    "your-current-model": {
      inputPricePerMillion: 0,
      outputPricePerMillion: 0,
    },

    "your-cheaper-model": {
      inputPricePerMillion: 0,
      outputPricePerMillion: 0,
    },
  */
};

export const DEFAULT_OPTIMIZATION_SETTINGS: OptimizationSettings = {
  cacheSavingsRate: 0.50,
  batchSavingsRate: 0.50,
  routingShare: 0.30,
  routingSavingsRate: 0.40,
  meterlineEligibleShare: 1,
  meterlineDiscount: 0.20,
};

function percentage(value: number): number {
  return Math.min(100, Math.max(0, value)) / 100;
}

function calculateSpend(
  inputTokens: number,
  outputTokens: number,
  pricing: ModelPricing
) {
  const inputCost =
    (inputTokens / 1_000_000) * pricing.inputPricePerMillion;

  const outputCost =
    (outputTokens / 1_000_000) * pricing.outputPricePerMillion;

  return {
    inputCost,
    outputCost,
    total: inputCost + outputCost,
  };
}

function roundMoney(value: number): number {
  return Math.round((value + Number.EPSILON) * 100) / 100;
}

export function calculateCost(
  workload: WorkloadInput,
  settings: OptimizationSettings = DEFAULT_OPTIMIZATION_SETTINGS
): CostBreakdown {
  // 1. Validate workload values.
  const numericValues = [
    workload.requestsPerMonth,
    workload.inputTokens,
    workload.outputTokens,
    workload.repeatedPrompt,
    workload.batchRequests,
  ];

  if (
    numericValues.some(
      (value) => !Number.isFinite(value) || value < 0
    ) ||
    !Number.isInteger(workload.requestsPerMonth) ||
    !workload.model
  ) {
    throw new Error("Please enter valid workload details.");
  }

  // 2. Get current model pricing.
  const currentPricing = MODEL_PRICING[workload.model.toLowerCase()];

  if (!currentPricing) {
    throw new Error(`Pricing is not configured for ${workload.model}.`);
  }

  const totalInputTokens =
    workload.requestsPerMonth * workload.inputTokens;

  const totalOutputTokens =
    workload.requestsPerMonth * workload.outputTokens;

  const currentSpend = calculateSpend(
    totalInputTokens,
    totalOutputTokens,
    currentPricing
  );

  const currentMonthlyCost = currentSpend.total;

  // Start with the current input and output costs.
  let remainingInputCost = currentSpend.inputCost;
  let remainingOutputCost = currentSpend.outputCost;

  // 3. Model downgrade savings.
  let modelDowngradeSavings = 0;

  if (workload.cheaperModel) {
    const cheaperPricing =
      MODEL_PRICING[workload.cheaperModel.toLowerCase()];

    if (!cheaperPricing) {
      throw new Error(
        `Pricing is not configured for ${workload.cheaperModel}.`
      );
    }

    const cheaperSpend = calculateSpend(
      totalInputTokens,
      totalOutputTokens,
      cheaperPricing
    );

    // Only count a downgrade if the alternative is actually cheaper.
    if (cheaperSpend.total < currentMonthlyCost) {
      modelDowngradeSavings =
        currentMonthlyCost - cheaperSpend.total;

      remainingInputCost = cheaperSpend.inputCost;
      remainingOutputCost = cheaperSpend.outputCost;
    }
  }

  // 4. Prompt caching savings.
  // Only applies to the repeated portion of input-token costs.
  const repeatedShare = percentage(workload.repeatedPrompt);
  const cacheRate = percentage(settings.cacheSavingsRate);

  const cachingSavings =
    remainingInputCost * repeatedShare * cacheRate;

  remainingInputCost -= cachingSavings;

  // 5. Batch processing savings.
  // Applied to the remaining spend, not the original spend.
  const remainingBeforeBatch =
    remainingInputCost + remainingOutputCost;

  const batchSavings =
    remainingBeforeBatch *
    percentage(workload.batchRequests) *
    percentage(settings.batchSavingsRate);

  const batchFactor =
    remainingBeforeBatch > 0
      ? (remainingBeforeBatch - batchSavings) / remainingBeforeBatch
      : 0;

  remainingInputCost *= batchFactor;
  remainingOutputCost *= batchFactor;

  // 6. Intelligent model routing savings.
  // Applied only to what remains after caching and batching.
  const remainingBeforeRouting =
    remainingInputCost + remainingOutputCost;

  const routingSavings =
    remainingBeforeRouting *
    percentage(settings.routingShare) *
    percentage(settings.routingSavingsRate);

  const routingFactor =
    remainingBeforeRouting > 0
      ? (remainingBeforeRouting - routingSavings) /
        remainingBeforeRouting
      : 0;

  remainingInputCost *= routingFactor;
  remainingOutputCost *= routingFactor;

  // 7. Meterline committed-capacity discount.
  // Applied last, only to eligible remaining spend.
  const remainingBeforeMeterline =
    remainingInputCost + remainingOutputCost;

  const meterlineSavings =
    remainingBeforeMeterline *
    percentage(settings.meterlineEligibleShare) *
    percentage(settings.meterlineDiscount);

  const finalMonthlyCost =
    remainingBeforeMeterline - meterlineSavings;

  // 8. Final savings.
  const totalSavings = currentMonthlyCost - finalMonthlyCost;

  const savingsPercentage =
    currentMonthlyCost > 0
      ? (totalSavings / currentMonthlyCost) * 100
      : 0;

  return {
    currentMonthlyCost: roundMoney(currentMonthlyCost),
    modelDowngradeSavings: roundMoney(modelDowngradeSavings),
    cachingSavings: roundMoney(cachingSavings),
    batchSavings: roundMoney(batchSavings),
    routingSavings: roundMoney(routingSavings),
    meterlineSavings: roundMoney(meterlineSavings),
    finalMonthlyCost: roundMoney(finalMonthlyCost),
    totalSavings: roundMoney(totalSavings),
    savingsPercentage: roundMoney(savingsPercentage),
  };
}
