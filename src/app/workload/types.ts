
export interface RecommendedModel {
  name: string;
  provider: string;
  monthlyCost: number;
  quality?: string;
  speed?: string;
  reason?: string;
}

export interface TechniqueSaving {
  technique: string;
  savings: number;
}

export interface WorkloadResults {
  currentMonthlySpend: number;
  optimizedMonthlySpend: number;
  recommendedModels: RecommendedModel[];
  techniqueSavings: TechniqueSaving[];
}
