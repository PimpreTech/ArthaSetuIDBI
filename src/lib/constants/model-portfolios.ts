// ─────────────────────────────────────────────────────────────
// ArthaSetu – Model Portfolios & Return Rate Tables
// Compliance-approved templates and deterministic lookups.
// ─────────────────────────────────────────────────────────────

import type { ModelPortfolio } from '../types/index';

export const MODEL_PORTFOLIOS: ModelPortfolio[] = [
  {
    templateId: 'conservative',
    name: 'Capital Shield',
    riskLevel: 'very_low',
    description:
      'Focused on capital preservation with minimal market exposure. Ideal for retirees and those with very low risk tolerance.',
    allocation: { equity: 10, debt: 75, gold: 10, cash: 5 },
    expectedReturnRange: { min: 6, max: 8 },
    suitableForHorizons: ['short'],
  },
  {
    templateId: 'moderate_conservative',
    name: 'Steady Growth',
    riskLevel: 'low',
    description:
      'Balanced towards stability with some growth exposure. Suitable for conservative investors with a medium-term outlook.',
    allocation: { equity: 25, debt: 55, gold: 10, cash: 10 },
    expectedReturnRange: { min: 7.5, max: 10 },
    suitableForHorizons: ['short', 'medium'],
  },
  {
    templateId: 'balanced',
    name: 'Balanced Advantage',
    riskLevel: 'moderate',
    description:
      'Equal focus on growth and stability. The most popular choice for working professionals with 5-10 year goals.',
    allocation: { equity: 50, debt: 35, gold: 10, cash: 5 },
    expectedReturnRange: { min: 9, max: 12.5 },
    suitableForHorizons: ['medium', 'long'],
  },
  {
    templateId: 'growth',
    name: 'Growth Accelerator',
    riskLevel: 'moderate_high',
    description:
      'Equity-heavy portfolio for investors comfortable with market volatility. Best for long-term wealth creation.',
    allocation: { equity: 65, debt: 20, gold: 10, cash: 5 },
    expectedReturnRange: { min: 10.5, max: 14 },
    suitableForHorizons: ['long'],
  },
  {
    templateId: 'aggressive',
    name: 'Maximum Growth',
    riskLevel: 'high',
    description:
      'Maximum equity exposure for aggressive long-term wealth creation. Only suitable for investors who can tolerate significant short-term volatility.',
    allocation: { equity: 80, debt: 10, gold: 5, cash: 5 },
    expectedReturnRange: { min: 12, max: 16 },
    suitableForHorizons: ['long'],
  },
];

/**
 * Return rate lookup table: (goalHorizonBucket × riskProfile) → assumed annual return %.
 * Used by the goal-planner engine for deterministic projection calculations.
 */
export const RETURN_RATE_TABLE: Record<string, Record<string, number>> = {
  short: {
    // < 3 years
    very_low: 6.5,
    low: 7.0,
    moderate: 7.5,
    moderate_high: 8.0,
    high: 8.5,
  },
  medium: {
    // 3-7 years
    very_low: 7.0,
    low: 8.0,
    moderate: 9.5,
    moderate_high: 11.0,
    high: 12.0,
  },
  long: {
    // > 7 years
    very_low: 7.5,
    low: 9.0,
    moderate: 11.0,
    moderate_high: 12.5,
    high: 14.0,
  },
};

/** Bucket months-remaining into a horizon category for return-rate lookup. */
export function getHorizonBucket(monthsRemaining: number): 'short' | 'medium' | 'long' {
  if (monthsRemaining < 36) return 'short';
  if (monthsRemaining < 84) return 'medium';
  return 'long';
}
