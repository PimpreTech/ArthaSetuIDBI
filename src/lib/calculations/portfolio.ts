import type { Investment, AssetAllocation } from '../types/index';

/**
 * Calculate current portfolio allocation percentages
 */
export function calculateCurrentAllocation(investments: Investment[]): AssetAllocation {
  const totalValue = investments.reduce((sum, inv) => sum + inv.currentValue, 0);
  if (totalValue === 0) return { equity: 0, debt: 0, gold: 0, cash: 0 };

  const byClass: Record<string, number> = {};
  investments.forEach(inv => {
    byClass[inv.assetClass] = (byClass[inv.assetClass] || 0) + inv.currentValue;
  });

  return {
    equity: Math.round((byClass['equity'] || 0) / totalValue * 100),
    debt: Math.round((byClass['debt'] || 0) / totalValue * 100),
    gold: Math.round((byClass['gold'] || 0) / totalValue * 100),
    cash: Math.round((byClass['cash'] || 0) / totalValue * 100),
  };
}

/**
 * Calculate allocation drift from target
 */
export function calculateAllocationDrift(
  current: AssetAllocation,
  target: AssetAllocation
): { assetClass: string; current: number; target: number; drift: number; direction: 'over' | 'under' }[] {
  const assetClasses = ['equity', 'debt', 'gold', 'cash'] as const;
  return assetClasses.map(ac => ({
    assetClass: ac,
    current: current[ac] || 0,
    target: target[ac] || 0,
    drift: (current[ac] || 0) - (target[ac] || 0),
    direction: ((current[ac] || 0) > (target[ac] || 0)) ? 'over' as const : 'under' as const,
  }));
}

/**
 * Detect if rebalancing is needed (any drift > threshold)
 */
export function detectRebalanceNeed(
  current: AssetAllocation,
  target: AssetAllocation,
  thresholdPP: number = 7
): { needsRebalance: boolean; drifts: ReturnType<typeof calculateAllocationDrift>; maxDrift: number } {
  const drifts = calculateAllocationDrift(current, target);
  const maxDrift = Math.max(...drifts.map(d => Math.abs(d.drift)));
  return {
    needsRebalance: maxDrift > thresholdPP,
    drifts,
    maxDrift,
  };
}

/**
 * Calculate net worth from accounts and investments
 */
export function calculateNetWorth(
  accountBalances: number[],
  investmentValues: number[],
  liabilities: number[] = []
): { totalAssets: number; totalLiabilities: number; netWorth: number } {
  const totalAccounts = accountBalances.reduce((a, b) => a + b, 0);
  const totalInvestments = investmentValues.reduce((a, b) => a + b, 0);
  const totalAssets = totalAccounts + totalInvestments;
  const totalLiabilities = liabilities.reduce((a, b) => a + b, 0);
  return {
    totalAssets,
    totalLiabilities,
    netWorth: totalAssets - totalLiabilities,
  };
}

/**
 * Calculate simple returns for an investment
 */
export function calculateSimpleReturns(
  currentValue: number,
  investedValue: number
): { absoluteReturn: number; percentageReturn: number } {
  const absoluteReturn = currentValue - investedValue;
  const percentageReturn = investedValue > 0
    ? Math.round((absoluteReturn / investedValue) * 10000) / 100
    : 0;
  return { absoluteReturn, percentageReturn };
}

/**
 * Calculate portfolio-level returns
 */
export function calculatePortfolioReturns(
  investments: Investment[]
): { totalInvested: number; totalCurrent: number; totalReturn: number; returnPercent: number } {
  const totalInvested = investments.reduce((sum, inv) => sum + inv.investedValue, 0);
  const totalCurrent = investments.reduce((sum, inv) => sum + inv.currentValue, 0);
  const totalReturn = totalCurrent - totalInvested;
  const returnPercent = totalInvested > 0 ? Math.round(totalReturn / totalInvested * 10000) / 100 : 0;
  return { totalInvested, totalCurrent, totalReturn, returnPercent };
}
