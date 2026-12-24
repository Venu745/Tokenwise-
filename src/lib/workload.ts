export type Workload = {
  provider: string;
  model: string;
  monthlyRequests: number | null;
  inputTokensPerRequest: number | null;
  outputTokensPerRequest: number | null;
  taskType: string;
  qualityRequirements: string;
};

export const emptyWorkload: Workload = {
  provider: "",
  model: "",
  monthlyRequests: null,
  inputTokensPerRequest: null,
  outputTokensPerRequest: null,
  taskType: "",
  qualityRequirements: "",
};