export interface Workload {
  provider: string;
  model: string;
  monthlyRequests: number | null;
  inputTokensPerRequest: number | null;
  outputTokensPerRequest: number | null;
  taskType: string;
  qualityRequirements: string;
}

export interface WorkloadResult {
  workload: Workload;
  totalInputTokens: number;
  totalOutputTokens: number;
  inputCost: number;
  outputCost: number;
  totalMonthlyCost: number;
}

export const initialWorkload: Workload = {
  provider: "",
  model: "",
  monthlyRequests: null,
  inputTokensPerRequest: null,
  outputTokensPerRequest: null,
  taskType: "",
  qualityRequirements: "",
};