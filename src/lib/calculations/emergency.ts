/**
 * Emergency fund calculations
 */

/**
 * Calculate emergency fund target
 * Business owners get higher multiple than salaried
 */
export function calculateEmergencyFundTarget(
  monthlyEssentialExpenses: number,
  employmentType: 'salaried' | 'business' | 'freelance' | 'retired'
): { target: number; months: number } {
  const multiplier = getMultiplier(employmentType);
  return {
    target: Math.round(monthlyEssentialExpenses * multiplier),
    months: multiplier,
  };
}

function getMultiplier(type: string): number {
  switch (type) {
    case 'salaried': return 3;
    case 'business': return 6;
    case 'freelance': return 6;
    case 'retired': return 12;
    default: return 4;
  }
}

/**
 * Calculate emergency fund gap
 */
export function calculateEmergencyFundGap(
  currentFund: number,
  target: number
): { gap: number; coverageMonths: number; targetMonths: number; isSufficient: boolean; percentComplete: number } {
  const gap = Math.max(0, target - currentFund);
  return {
    gap,
    coverageMonths: target > 0 ? Math.round(currentFund / (target / 6) * 10) / 10 : 0, // approximate
    targetMonths: 6,
    isSufficient: currentFund >= target,
    percentComplete: target > 0 ? Math.min(100, Math.round(currentFund / target * 100)) : 100,
  };
}
