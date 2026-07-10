import type { Transaction, TransactionCategory } from '../types';
import type { SpendingBreakdown } from '../types/index';

export interface CategoryBaseline {
  category: TransactionCategory;
  mean: number;
  stdev: number;
  months: number;
}

/**
 * Calculate rolling baseline statistics per spending category
 */
export function calculateCategoryBaseline(
  transactions: Transaction[],
  months: number = 3
): CategoryBaseline[] {
  // Group transactions by month and category (only debits)
  const debits = transactions.filter(t => t.direction === 'debit');
  const monthlyByCategory = new Map<string, Map<string, number>>();

  debits.forEach(t => {
    const month = t.date.substring(0, 7); // YYYY-MM
    if (!monthlyByCategory.has(t.category)) {
      monthlyByCategory.set(t.category, new Map());
    }
    const categoryMap = monthlyByCategory.get(t.category)!;
    categoryMap.set(month, (categoryMap.get(month) || 0) + t.amount);
  });

  const baselines: CategoryBaseline[] = [];

  monthlyByCategory.forEach((monthMap, category) => {
    const values = Array.from(monthMap.values());
    if (values.length < 2) return;

    // Take last N months
    const recentValues = values.slice(-months);
    const mean = recentValues.reduce((a, b) => a + b, 0) / recentValues.length;
    const variance = recentValues.reduce((sum, v) => sum + Math.pow(v - mean, 2), 0) / recentValues.length;
    const stdev = Math.sqrt(variance);

    baselines.push({
      category: category as TransactionCategory,
      mean: Math.round(mean),
      stdev: Math.round(stdev),
      months: recentValues.length,
    });
  });

  return baselines;
}

/**
 * Detect spending anomalies: category spend > (mean + 1.5 * stdev)
 */
export function detectSpendingAnomalies(
  transactions: Transaction[],
  baselines: CategoryBaseline[],
  currentMonth: string // YYYY-MM format
): { category: TransactionCategory; currentSpend: number; baseline: number; threshold: number; excessAmount: number }[] {
  const currentMonthDebits = transactions.filter(
    t => t.direction === 'debit' && t.date.startsWith(currentMonth)
  );

  // Sum by category for current month
  const currentSpending = new Map<TransactionCategory, number>();
  currentMonthDebits.forEach(t => {
    currentSpending.set(t.category, (currentSpending.get(t.category) || 0) + t.amount);
  });

  const anomalies: { category: TransactionCategory; currentSpend: number; baseline: number; threshold: number; excessAmount: number }[] = [];

  baselines.forEach(baseline => {
    const currentSpend = currentSpending.get(baseline.category) || 0;
    const threshold = baseline.mean + 1.5 * baseline.stdev;

    if (currentSpend > threshold && baseline.months >= 2) {
      anomalies.push({
        category: baseline.category,
        currentSpend,
        baseline: baseline.mean,
        threshold: Math.round(threshold),
        excessAmount: Math.round(currentSpend - baseline.mean),
      });
    }
  });

  return anomalies.sort((a, b) => b.excessAmount - a.excessAmount);
}

/**
 * Calculate spending breakdown by category for a given period
 */
export function calculateSpendingBreakdown(
  transactions: Transaction[],
  currentMonth: string,
  previousMonth: string
): SpendingBreakdown[] {
  const currentDebits = transactions.filter(
    t => t.direction === 'debit' && t.date.startsWith(currentMonth)
  );
  const prevDebits = transactions.filter(
    t => t.direction === 'debit' && t.date.startsWith(previousMonth)
  );

  // Sum current month by category
  const currentByCategory = new Map<TransactionCategory, number>();
  let totalCurrent = 0;
  currentDebits.forEach(t => {
    currentByCategory.set(t.category, (currentByCategory.get(t.category) || 0) + t.amount);
    totalCurrent += t.amount;
  });

  // Sum previous month by category
  const prevByCategory = new Map<TransactionCategory, number>();
  prevDebits.forEach(t => {
    prevByCategory.set(t.category, (prevByCategory.get(t.category) || 0) + t.amount);
  });

  const baselines = calculateCategoryBaseline(transactions, 3);
  const anomalyCategories = new Set(
    detectSpendingAnomalies(transactions, baselines, currentMonth).map(a => a.category)
  );

  const breakdown: SpendingBreakdown[] = [];

  currentByCategory.forEach((amount, category) => {
    const prevAmount = prevByCategory.get(category) || 0;
    const changePercent = prevAmount > 0 ? Math.round((amount - prevAmount) / prevAmount * 100) : 0;

    breakdown.push({
      category,
      amount,
      percentage: totalCurrent > 0 ? Math.round(amount / totalCurrent * 100) : 0,
      previousMonthAmount: prevAmount,
      changePercent,
      isAnomaly: anomalyCategories.has(category),
    });
  });

  return breakdown.sort((a, b) => b.amount - a.amount);
}
