/**
 * Budget calculations using 50/30/20 framework
 * Adjusted for actual fixed obligations
 */

export interface BudgetAllocation {
  needs: { amount: number; percentage: number; categories: BudgetCategory[] };
  wants: { amount: number; percentage: number; categories: BudgetCategory[] };
  savings: { amount: number; percentage: number; categories: BudgetCategory[] };
  totalIncome: number;
}

export interface BudgetCategory {
  name: string;
  suggestedAmount: number;
  actualAmount?: number;
  isFixed: boolean;
}

/**
 * Calculate a recommended budget using 50/30/20 rule,
 * adjusted for actual fixed obligations (EMIs, rent)
 */
export function calculateBudget(
  monthlyIncome: number,
  fixedObligations: { rent: number; emis: number; insurance: number; utilities: number }
): BudgetAllocation {
  const totalFixed = fixedObligations.rent + fixedObligations.emis +
    fixedObligations.insurance + fixedObligations.utilities;

  // Ideal 50/30/20 split
  const idealNeeds = monthlyIncome * 0.50;

  // Adjust: if fixed obligations exceed 50%, compress wants and savings proportionally
  const needsBudget = Math.max(idealNeeds, totalFixed + monthlyIncome * 0.05);
  const remainingAfterNeeds = monthlyIncome - needsBudget;

  // Split remaining 60/40 between wants and savings
  let wantsBudget = remainingAfterNeeds * 0.6;
  let savingsBudget = remainingAfterNeeds * 0.4;

  // Ensure minimums
  if (savingsBudget < monthlyIncome * 0.10) {
    savingsBudget = monthlyIncome * 0.10;
    wantsBudget = monthlyIncome - needsBudget - savingsBudget;
  }

  return {
    needs: {
      amount: Math.round(needsBudget),
      percentage: Math.round(needsBudget / monthlyIncome * 100),
      categories: [
        { name: 'Rent/Housing', suggestedAmount: fixedObligations.rent, isFixed: true },
        { name: 'EMIs', suggestedAmount: fixedObligations.emis, isFixed: true },
        { name: 'Insurance', suggestedAmount: fixedObligations.insurance, isFixed: true },
        { name: 'Utilities', suggestedAmount: fixedObligations.utilities, isFixed: true },
        { name: 'Groceries', suggestedAmount: Math.round((needsBudget - totalFixed) * 0.5), isFixed: false },
        { name: 'Transportation', suggestedAmount: Math.round((needsBudget - totalFixed) * 0.3), isFixed: false },
        { name: 'Healthcare', suggestedAmount: Math.round((needsBudget - totalFixed) * 0.2), isFixed: false },
      ],
    },
    wants: {
      amount: Math.round(wantsBudget),
      percentage: Math.round(wantsBudget / monthlyIncome * 100),
      categories: [
        { name: 'Dining Out', suggestedAmount: Math.round(wantsBudget * 0.25), isFixed: false },
        { name: 'Entertainment', suggestedAmount: Math.round(wantsBudget * 0.20), isFixed: false },
        { name: 'Shopping', suggestedAmount: Math.round(wantsBudget * 0.30), isFixed: false },
        { name: 'Subscriptions', suggestedAmount: Math.round(wantsBudget * 0.10), isFixed: false },
        { name: 'Personal Care', suggestedAmount: Math.round(wantsBudget * 0.15), isFixed: false },
      ],
    },
    savings: {
      amount: Math.round(savingsBudget),
      percentage: Math.round(savingsBudget / monthlyIncome * 100),
      categories: [
        { name: 'Investments (SIP)', suggestedAmount: Math.round(savingsBudget * 0.60), isFixed: false },
        { name: 'Emergency Fund', suggestedAmount: Math.round(savingsBudget * 0.20), isFixed: false },
        { name: 'Goal Savings', suggestedAmount: Math.round(savingsBudget * 0.20), isFixed: false },
      ],
    },
    totalIncome: monthlyIncome,
  };
}
