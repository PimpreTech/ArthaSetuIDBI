/**
 * SIP and investment calculation functions
 * These are deterministic — the LLM never calculates these, only narrates the results.
 */

/**
 * Calculate required monthly SIP to reach a target amount
 * Uses Future Value of Annuity formula: FV = PMT * [((1+r)^n - 1) / r]
 * Solving for PMT: PMT = FV * r / ((1+r)^n - 1)
 */
export function calculateRequiredMonthlySIP(
  targetAmount: number,
  monthsRemaining: number,
  annualReturnRate: number // as percentage, e.g. 12 for 12%
): number {
  if (monthsRemaining <= 0) return targetAmount;
  if (annualReturnRate === 0) return targetAmount / monthsRemaining;

  const monthlyRate = annualReturnRate / 100 / 12;
  const n = monthsRemaining;
  const sip = targetAmount * monthlyRate / (Math.pow(1 + monthlyRate, n) - 1);
  return Math.round(sip);
}

/**
 * Calculate future value of a monthly SIP
 * FV = PMT * [((1+r)^n - 1) / r]
 */
export function calculateSIPFutureValue(
  monthlyAmount: number,
  months: number,
  annualReturnRate: number
): number {
  if (months <= 0) return 0;
  if (annualReturnRate === 0) return monthlyAmount * months;

  const monthlyRate = annualReturnRate / 100 / 12;
  const fv = monthlyAmount * ((Math.pow(1 + monthlyRate, months) - 1) / monthlyRate);
  return Math.round(fv);
}

/**
 * Calculate future value of a lump sum investment
 * FV = PV * (1 + r/n)^(n*t)
 */
export function calculateLumpSumGrowth(
  principal: number,
  years: number,
  annualReturnRate: number,
  compoundingFrequency: number = 12 // monthly
): number {
  if (years <= 0) return principal;
  const r = annualReturnRate / 100;
  const fv = principal * Math.pow(1 + r / compoundingFrequency, compoundingFrequency * years);
  return Math.round(fv);
}

/**
 * Calculate required monthly contribution considering existing savings
 */
export function calculateRequiredContribution(
  targetAmount: number,
  currentSavings: number,
  monthsRemaining: number,
  annualReturnRate: number
): number {
  if (monthsRemaining <= 0) return Math.max(0, targetAmount - currentSavings);

  // Future value of existing savings
  const fvExisting = calculateLumpSumGrowth(currentSavings, monthsRemaining / 12, annualReturnRate);
  const remainingTarget = Math.max(0, targetAmount - fvExisting);

  if (remainingTarget <= 0) return 0;
  return calculateRequiredMonthlySIP(remainingTarget, monthsRemaining, annualReturnRate);
}

/**
 * Calculate probability of success for a goal based on contribution vs required
 */
export function calculateGoalProbability(
  actualMonthlyContribution: number,
  requiredMonthlyContribution: number
): number {
  if (requiredMonthlyContribution <= 0) return 100;
  const ratio = actualMonthlyContribution / requiredMonthlyContribution;
  // Map ratio to probability using a linear cap
  const probability = Math.min(100, Math.max(0, Math.round(ratio * 100)));
  return probability;
}

/**
 * Generate month-by-month SIP projection
 */
export function generateSIPProjection(
  monthlyAmount: number,
  months: number,
  annualReturnRate: number
): { month: number; invested: number; value: number; gains: number }[] {
  const monthlyRate = annualReturnRate / 100 / 12;
  const projection: { month: number; invested: number; value: number; gains: number }[] = [];
  let totalInvested = 0;
  let currentValue = 0;

  for (let i = 1; i <= months; i++) {
    totalInvested += monthlyAmount;
    currentValue = (currentValue + monthlyAmount) * (1 + monthlyRate);

    if (i % (months > 60 ? 12 : months > 24 ? 6 : 3) === 0 || i === months) {
      projection.push({
        month: i,
        invested: Math.round(totalInvested),
        value: Math.round(currentValue),
        gains: Math.round(currentValue - totalInvested),
      });
    }
  }
  return projection;
}
