/**
 * financialSnapshot.ts — THE single source of truth for all derived financial metrics.
 * Every screen, every chat response, every insight pulls from here.
 * No screen ever recomputes income, spending, allocation, or wellness independently.
 */
import type { Investment, Goal, Transaction, WellnessScore, AssetAllocation, SpendingBreakdown, TransactionCategory } from '../types/index';
import { calculateFinancialWellnessScore } from './wellness';
import type { PersonaData } from '@/data/seed/personas';

// ─── Types ───────────────────────────────────────────────────────────

export interface FullAssetAllocation extends AssetAllocation {
  real_estate: number;
  alternative: number;
  [key: string]: number;
}

export interface ProcessedGoal {
  goal: Goal;
  /** Progress = contributions sum / target, capped at 100 */
  progressPercent: number;
  /** Pace = are contributions keeping up with required rate? 0-100 */
  pacePercent: number;
  /** Is the goal achieved? */
  isAchieved: boolean;
  /** Months remaining to target date */
  monthsRemaining: number;
  /** Actual contributions sum (NOT portfolio value) */
  contributionsTotal: number;
}

export interface PortfolioReturns {
  totalInvested: number;
  totalCurrent: number;
  totalReturn: number;
  returnPercent: number;
}

export interface CategorySpend {
  category: TransactionCategory;
  label: string;
  amount: number;
  prevAmount: number;
  pct: number;
  change: number;
  isAnomaly: boolean;
  isFixed: boolean;
}

export interface FinancialSnapshot {
  // Identity
  personaId: string;
  firstName: string;
  segment: 'mass' | 'affluent' | 'hni';
  age: number;
  tone: string;
  riskLevel: string;

  // Net Worth
  totalAccountBalance: number;
  totalInvestmentValue: number;
  netWorth: number;

  // Income & Spending
  monthlyIncome: number;
  currentMonthSpending: number;
  previousMonthSpending: number;
  spendingChangePercent: number;
  averageMonthlySpending: number;
  savingsRate: number; // percentage

  // Portfolio
  portfolioReturns: PortfolioReturns | null;
  allocation: FullAssetAllocation;
  hasInvestments: boolean;

  // Goals
  processedGoals: ProcessedGoal[];

  // Wellness
  wellnessScore: WellnessScore;

  // Spending breakdown
  currentMonthBreakdown: CategorySpend[];
  fixedCosts: CategorySpend[];
  discretionarySpending: CategorySpend[];
  totalFixedCosts: number;
  totalDiscretionary: number;

  // Emergency fund
  emergencyFundMonths: number;
  emergencyFundTarget: number;
  emergencyFundCurrent: number;
}

// ─── Constants ────────────────────────────────────────────────────────

const CURRENT_MONTH = '2026-06';
const PREVIOUS_MONTH = '2026-05';
const TOTAL_DATA_MONTHS = 6;

const FIXED_CATEGORIES: TransactionCategory[] = ['rent', 'emi', 'insurance', 'utilities'];

const CATEGORY_LABELS: Record<string, string> = {
  salary: 'Salary', freelance: 'Freelance', investment_income: 'Investment Income',
  refund: 'Refund', transfer_in: 'Transfer In', food_delivery: 'Food Delivery',
  dining: 'Dining Out', groceries: 'Groceries', rent: 'Rent', utilities: 'Utilities',
  transportation: 'Transport', fuel: 'Fuel', entertainment: 'Entertainment',
  shopping: 'Shopping', subscriptions: 'Subscriptions', healthcare: 'Healthcare',
  education: 'Education', insurance: 'Insurance', emi: 'EMI',
  investment: 'Investment', transfer_out: 'Transfer Out', atm_withdrawal: 'ATM', other: 'Other',
};

// ─── Core Computation ─────────────────────────────────────────────────

export function computeFinancialSnapshot(data: PersonaData): FinancialSnapshot {
  const { customer, accounts, investments, goals, transactions, riskProfile } = data;

  const firstName = customer.name.split(' ')[0];
  const age = new Date().getFullYear() - new Date(customer.dob).getFullYear();

  // ── Net Worth ──
  const totalAccountBalance = accounts.reduce((s, a) => s + a.balance, 0);
  const totalInvestmentValue = investments.reduce((s, i) => s + i.currentValue, 0);
  const netWorth = totalAccountBalance + totalInvestmentValue;

  // ── Income (from salary transactions) ──
  const salaryTxns = transactions.filter(t => t.category === 'salary');
  const monthlyIncome = salaryTxns.length > 0
    ? salaryTxns.reduce((s, t) => s + t.amount, 0) / TOTAL_DATA_MONTHS
    : 0;

  // ── Spending (current month vs previous month) ──
  const currentDebits = transactions.filter(t => t.direction === 'debit' && t.date.startsWith(CURRENT_MONTH));
  const prevDebits = transactions.filter(t => t.direction === 'debit' && t.date.startsWith(PREVIOUS_MONTH));
  const allDebits = transactions.filter(t => t.direction === 'debit');

  const currentMonthSpending = currentDebits.reduce((s, t) => s + t.amount, 0);
  const previousMonthSpending = prevDebits.reduce((s, t) => s + t.amount, 0);
  const averageMonthlySpending = allDebits.reduce((s, t) => s + t.amount, 0) / TOTAL_DATA_MONTHS;
  const spendingChangePercent = previousMonthSpending > 0
    ? Math.round((currentMonthSpending - previousMonthSpending) / previousMonthSpending * 100)
    : 0;
  const savingsRate = monthlyIncome > 0
    ? Math.round((monthlyIncome - averageMonthlySpending) / monthlyIncome * 100)
    : 0;

  // ── Spending Breakdown ──
  const byCatCurrent = new Map<TransactionCategory, number>();
  const byCatPrev = new Map<TransactionCategory, number>();
  currentDebits.forEach(t => byCatCurrent.set(t.category, (byCatCurrent.get(t.category) || 0) + t.amount));
  prevDebits.forEach(t => byCatPrev.set(t.category, (byCatPrev.get(t.category) || 0) + t.amount));

  const allCategories = new Set([...byCatCurrent.keys(), ...byCatPrev.keys()]);
  const breakdown: CategorySpend[] = [];
  allCategories.forEach(cat => {
    const current = byCatCurrent.get(cat) || 0;
    const prev = byCatPrev.get(cat) || 0;
    if (current <= 0) return;
    const isFixed = FIXED_CATEGORIES.includes(cat);
    breakdown.push({
      category: cat,
      label: CATEGORY_LABELS[cat] || cat.replace(/_/g, ' '),
      amount: current,
      prevAmount: prev,
      pct: currentMonthSpending > 0 ? Math.round(current / currentMonthSpending * 100) : 0,
      change: prev > 0 ? Math.round((current - prev) / prev * 100) : 0,
      isAnomaly: prev > 0 && current > prev * 1.4 && current > 1000,
      isFixed,
    });
  });
  breakdown.sort((a, b) => b.amount - a.amount);

  const fixedCosts = breakdown.filter(b => b.isFixed);
  const discretionarySpending = breakdown.filter(b => !b.isFixed);
  const totalFixedCosts = fixedCosts.reduce((s, b) => s + b.amount, 0);
  const totalDiscretionary = discretionarySpending.reduce((s, b) => s + b.amount, 0);

  // ── Portfolio ──
  const hasInvestments = investments.length > 0;
  let portfolioReturns: PortfolioReturns | null = null;
  if (hasInvestments) {
    const totalInvested = investments.reduce((s, i) => s + i.investedValue, 0);
    const totalCurrent = investments.reduce((s, i) => s + i.currentValue, 0);
    const totalReturn = totalCurrent - totalInvested;
    portfolioReturns = {
      totalInvested,
      totalCurrent,
      totalReturn,
      returnPercent: totalInvested > 0 ? Math.round(totalReturn / totalInvested * 10000) / 100 : 0,
    };
  }

  // ── Full Asset Allocation (all classes, always sums to 100) ──
  const allocation = computeFullAllocation(investments);

  // ── Goals (contribution-sum approach) ──
  const processedGoals = goals.map(g => processGoal(g));

  // ── Emergency Fund ──
  const emergencyFundTarget = averageMonthlySpending * 6;
  const emergencyFundCurrent = totalAccountBalance;
  const emergencyFundMonths = averageMonthlySpending > 0 ? emergencyFundCurrent / averageMonthlySpending : 0;

  // ── Wellness Score ──
  const goalMonthsContributed = goals.length > 0
    ? goals.reduce((s, g) => s + g.contributions.filter(c => c.amount > 0).length, 0) / (goals.length * TOTAL_DATA_MONTHS) * 100
    : 0;

  const monthlySpends = Array.from({ length: TOTAL_DATA_MONTHS }, (_, i) => {
    const m = String(i + 1).padStart(2, '0');
    return transactions.filter(t => t.direction === 'debit' && t.date.startsWith(`2026-${m}`)).reduce((s, t) => s + t.amount, 0);
  });
  const meanSpend = monthlySpends.reduce((a, b) => a + b, 0) / TOTAL_DATA_MONTHS;
  const spendStdev = Math.sqrt(monthlySpends.reduce((s, v) => s + Math.pow(v - meanSpend, 2), 0) / TOTAL_DATA_MONTHS);
  const spendingVolatility = meanSpend > 0 ? (spendStdev / meanSpend) * 100 : 0;

  const debtPayments = allDebits.filter(t => t.category === 'emi').reduce((s, t) => s + t.amount, 0) / TOTAL_DATA_MONTHS;
  const debtToIncome = monthlyIncome > 0 ? (debtPayments / monthlyIncome) * 100 : 0;

  const wellnessScore = calculateFinancialWellnessScore(
    savingsRate,
    goalMonthsContributed,
    spendingVolatility,
    emergencyFundMonths,
    debtToIncome
  );

  return {
    personaId: customer.customerId,
    firstName,
    segment: customer.segment,
    age,
    tone: customer.communicationTonePreference,
    riskLevel: riskProfile.currentEffectiveLevel,
    totalAccountBalance,
    totalInvestmentValue,
    netWorth,
    monthlyIncome,
    currentMonthSpending,
    previousMonthSpending,
    spendingChangePercent,
    averageMonthlySpending,
    savingsRate,
    portfolioReturns,
    allocation,
    hasInvestments,
    processedGoals,
    wellnessScore,
    currentMonthBreakdown: breakdown,
    fixedCosts,
    discretionarySpending,
    totalFixedCosts,
    totalDiscretionary,
    emergencyFundMonths,
    emergencyFundTarget,
    emergencyFundCurrent,
  };
}

// ─── Helpers ──────────────────────────────────────────────────────────

function computeFullAllocation(investments: Investment[]): FullAssetAllocation {
  const totalValue = investments.reduce((s, i) => s + i.currentValue, 0);
  const base: FullAssetAllocation = { equity: 0, debt: 0, gold: 0, cash: 0, real_estate: 0, alternative: 0 };
  if (totalValue === 0) return base;

  const byClass: Record<string, number> = {};
  investments.forEach(inv => {
    byClass[inv.assetClass] = (byClass[inv.assetClass] || 0) + inv.currentValue;
  });

  // Compute raw percentages
  const entries = Object.entries(byClass);
  const rawPcts: Record<string, number> = {};
  entries.forEach(([cls, val]) => {
    rawPcts[cls] = (val / totalValue) * 100;
  });

  // Round and normalize to exactly 100
  const rounded: Record<string, number> = {};
  let sum = 0;
  entries.forEach(([cls]) => {
    rounded[cls] = Math.round(rawPcts[cls]);
    sum += rounded[cls];
  });

  // Adjust largest bucket to make sum exactly 100
  if (sum !== 100 && entries.length > 0) {
    const largest = entries.reduce((a, b) => (byClass[a[0]] > byClass[b[0]] ? a : b));
    rounded[largest[0]] += 100 - sum;
  }

  return {
    equity: rounded['equity'] || 0,
    debt: rounded['debt'] || 0,
    gold: rounded['gold'] || 0,
    cash: rounded['cash'] || 0,
    real_estate: rounded['real_estate'] || 0,
    alternative: rounded['alternative'] || 0,
  };
}

function processGoal(g: Goal): ProcessedGoal {
  // currentAmount = sum of actual contributions (NOT portfolio value)
  const contributionsTotal = g.contributions.reduce((s, c) => s + c.amount, 0);
  // Use the smaller of stated currentAmount and contributions total
  // (for fully seeded personas like Rohan/Ananya, currentAmount is set correctly)
  const effectiveAmount = Math.min(g.currentAmount, g.targetAmount);
  const progressPercent = g.targetAmount > 0
    ? Math.min(100, Math.round((effectiveAmount / g.targetAmount) * 100))
    : 0;

  const now = new Date();
  const targetDate = new Date(g.targetDate);
  const monthsRemaining = Math.max(0, Math.round((targetDate.getTime() - now.getTime()) / (1000 * 60 * 60 * 24 * 30)));

  // Pace: are contributions keeping up with the required rate?
  const monthsElapsed = Math.max(1, g.contributions.length);
  const actualMonthlyRate = contributionsTotal / monthsElapsed;
  const pacePercent = g.requiredMonthlyContribution > 0
    ? Math.min(100, Math.round((actualMonthlyRate / g.requiredMonthlyContribution) * 100))
    : (contributionsTotal > 0 ? 100 : 0);

  const isAchieved = effectiveAmount >= g.targetAmount || g.status === 'achieved';

  return {
    goal: g,
    progressPercent,
    pacePercent,
    isAchieved,
    monthsRemaining,
    contributionsTotal,
  };
}
