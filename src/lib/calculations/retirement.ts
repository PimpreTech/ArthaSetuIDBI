/**
 * Retirement planning calculations
 */

import { calculateLumpSumGrowth, calculateRequiredMonthlySIP } from './sip';

/**
 * Calculate inflation-adjusted retirement corpus needed
 */
export function calculateRetirementCorpus(
  currentAge: number,
  retirementAge: number,
  currentMonthlyExpenses: number,
  inflationRate: number = 6, // percentage
  postRetirementYears: number = 25,
  postRetirementReturn: number = 7 // conservative post-retirement
): number {
  const yearsToRetirement = retirementAge - currentAge;
  if (yearsToRetirement <= 0) {
    // Already at/past retirement age
    return calculatePresentValueOfAnnuity(
      currentMonthlyExpenses * 12,
      postRetirementYears,
      postRetirementReturn - inflationRate
    );
  }

  // Inflate current expenses to retirement date
  const inflatedAnnualExpenses = (currentMonthlyExpenses * 12) *
    Math.pow(1 + inflationRate / 100, yearsToRetirement);

  // Calculate corpus needed at retirement (PV of annuity)
  const realReturn = ((1 + postRetirementReturn / 100) / (1 + inflationRate / 100) - 1) * 100;
  const corpus = calculatePresentValueOfAnnuity(
    inflatedAnnualExpenses,
    postRetirementYears,
    realReturn > 0 ? realReturn : 1
  );

  return Math.round(corpus);
}

/**
 * Present Value of Annuity
 */
function calculatePresentValueOfAnnuity(
  annualPayment: number,
  years: number,
  discountRate: number
): number {
  const r = discountRate / 100;
  if (r === 0) return annualPayment * years;
  return annualPayment * ((1 - Math.pow(1 + r, -years)) / r);
}

/**
 * Calculate retirement gap
 */
export function calculateRetirementGap(
  targetCorpus: number,
  currentSavings: number,
  monthlyContribution: number,
  yearsToRetirement: number,
  annualReturnRate: number
): {
  targetCorpus: number;
  projectedCorpus: number;
  gap: number;
  isOnTrack: boolean;
  additionalMonthlyNeeded: number;
} {
  const months = yearsToRetirement * 12;
  const fvSavings = calculateLumpSumGrowth(currentSavings, yearsToRetirement, annualReturnRate);
  const fvSIP = monthlyContribution > 0
    ? monthlyContribution * ((Math.pow(1 + annualReturnRate / 100 / 12, months) - 1) / (annualReturnRate / 100 / 12))
    : 0;
  const projectedCorpus = Math.round(fvSavings + fvSIP);
  const gap = Math.max(0, targetCorpus - projectedCorpus);

  let additionalMonthlyNeeded = 0;
  if (gap > 0) {
    additionalMonthlyNeeded = calculateRequiredMonthlySIP(gap, months, annualReturnRate);
  }

  return {
    targetCorpus,
    projectedCorpus,
    gap,
    isOnTrack: gap <= 0,
    additionalMonthlyNeeded,
  };
}

/**
 * Generate year-by-year retirement corpus projection
 */
export function generateRetirementProjection(
  currentSavings: number,
  monthlyContribution: number,
  yearsToRetirement: number,
  annualReturnRate: number
): { year: number; age: number; corpus: number; target: number }[] {
  const projection: { year: number; age: number; corpus: number; target: number }[] = [];
  const monthlyRate = annualReturnRate / 100 / 12;
  let corpus = currentSavings;

  for (let year = 0; year <= yearsToRetirement; year++) {
    if (year > 0) {
      for (let m = 0; m < 12; m++) {
        corpus = (corpus + monthlyContribution) * (1 + monthlyRate);
      }
    }
    projection.push({
      year,
      age: 0, // will be filled by caller
      corpus: Math.round(corpus),
      target: 0, // will be filled by caller
    });
  }
  return projection;
}
