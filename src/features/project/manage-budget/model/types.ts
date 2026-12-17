export interface ProjectBudgetSummary {
  approvedBudget: number;
  actualSpend: number;
  forecastVariance: number;
}

export type SaveProjectBudgetInput = ProjectBudgetSummary;
