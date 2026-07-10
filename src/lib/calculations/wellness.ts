import type { WellnessScore } from '../types/index';

/**
 * Calculate Financial Wellness Score (0-100)
 * Deterministic weighted formula, never LLM-generated
 *
 * Weights:
 * - Savings Rate: 25%
 * - Goal Consistency: 20%
 * - Spending Volatility: 15%
 * - Emergency Fund Coverage: 25%
 * - Debt Ratio: 15%
 */
export function calculateFinancialWellnessScore(
  savingsRatePercent: number,         // monthly savings / monthly income * 100
  goalContributionConsistency: number, // % of months with on-time contributions (0-100)
  spendingVolatilityPercent: number,   // stdev of monthly spending / mean * 100 (lower is better)
  emergencyFundMonths: number,         // months of expenses covered by emergency fund
  debtToIncomePercent: number          // monthly debt payments / monthly income * 100
): WellnessScore {
  // Score each component (0-100)
  const savingsScore = scoreSavingsRate(savingsRatePercent);
  const goalScore = Math.min(100, goalContributionConsistency);
  const volatilityScore = scoreVolatility(spendingVolatilityPercent);
  const emergencyScore = scoreEmergencyFund(emergencyFundMonths);
  const debtScore = scoreDebtRatio(debtToIncomePercent);

  // Weighted average
  const overall = Math.round(
    savingsScore * 0.25 +
    goalScore * 0.20 +
    volatilityScore * 0.15 +
    emergencyScore * 0.25 +
    debtScore * 0.15
  );

  return {
    overall: Math.min(100, Math.max(0, overall)),
    savingsRate: { score: savingsScore, value: savingsRatePercent },
    goalConsistency: { score: goalScore, value: goalContributionConsistency },
    spendingVolatility: { score: volatilityScore, value: spendingVolatilityPercent },
    emergencyFundCoverage: { score: emergencyScore, value: emergencyFundMonths },
    debtRatio: { score: debtScore, value: debtToIncomePercent },
    trend: 'stable', // caller should compute trend from historical scores
  };
}

function scoreSavingsRate(rate: number): number {
  if (rate >= 30) return 100;
  if (rate >= 20) return 80;
  if (rate >= 15) return 65;
  if (rate >= 10) return 50;
  if (rate >= 5) return 30;
  return Math.max(0, rate * 6);
}

function scoreVolatility(volatility: number): number {
  // Lower volatility = better score
  if (volatility <= 10) return 100;
  if (volatility <= 20) return 80;
  if (volatility <= 30) return 60;
  if (volatility <= 50) return 40;
  return Math.max(0, 100 - volatility);
}

function scoreEmergencyFund(months: number): number {
  if (months >= 6) return 100;
  if (months >= 3) return 70;
  if (months >= 1) return 40;
  return Math.max(0, months * 40);
}

function scoreDebtRatio(ratio: number): number {
  // Lower debt ratio = better score
  if (ratio <= 0) return 100;
  if (ratio <= 20) return 85;
  if (ratio <= 36) return 65;
  if (ratio <= 50) return 40;
  return Math.max(0, 100 - ratio * 1.5);
}
