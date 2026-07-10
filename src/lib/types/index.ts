// ─────────────────────────────────────────────────────────────
// ArthaSetu – Core Type Definitions
// All data model interfaces used across the platform.
// ─────────────────────────────────────────────────────────────

// ── Customer ────────────────────────────────────────────────

export interface Customer {
  customerId: string;
  name: string;
  dob: string; // ISO date
  panMasked: string; // e.g. XXXXX1234X
  email: string;
  phone: string;
  kycStatus: 'verified' | 'pending' | 'rejected';
  segment: 'mass' | 'affluent' | 'hni';
  onboardingCompletedAt: string | null;
  communicationTonePreference: 'concise' | 'detailed' | 'formal' | 'casual';
  assignedRmId: string | null;
  avatarUrl?: string;
}

// ── Account ─────────────────────────────────────────────────

export interface Account {
  accountId: string;
  customerId: string;
  type: 'savings' | 'current' | 'fd';
  balance: number;
  currency: string;
  openedDate: string;
  bankName: string;
  accountNumber: string; // masked
}

// ── Transaction ─────────────────────────────────────────────

export interface Transaction {
  transactionId: string;
  customerId: string;
  accountId: string;
  date: string;
  amount: number;
  direction: 'debit' | 'credit';
  category: TransactionCategory;
  merchant: string;
  description: string;
  isAnomalyFlagged: boolean;
  recategorizedByUser: boolean;
}

export type TransactionCategory =
  | 'salary' | 'freelance' | 'investment_income' | 'refund' | 'transfer_in'
  | 'food_delivery' | 'dining' | 'groceries' | 'rent' | 'utilities'
  | 'transportation' | 'fuel' | 'entertainment' | 'shopping' | 'subscriptions'
  | 'healthcare' | 'education' | 'insurance' | 'emi' | 'investment'
  | 'transfer_out' | 'atm_withdrawal' | 'other';

// ── Investment ──────────────────────────────────────────────

export interface Investment {
  investmentId: string;
  customerId: string;
  instrumentType: 'mutual_fund' | 'equity' | 'fd' | 'gold' | 'ppf' | 'epf' | 'nps' | 'scss' | 'bonds' | 'real_estate' | 'aif' | 'pms';
  instrumentName: string;
  units: number;
  currentValue: number;
  investedValue: number;
  purchaseDate: string;
  assetClass: 'equity' | 'debt' | 'gold' | 'cash' | 'alternative' | 'real_estate';
  sipAmount?: number;
  sipDay?: number;
  maturityDate?: string;
  interestRate?: number;
}

// ── Goal ────────────────────────────────────────────────────

export interface Goal {
  goalId: string;
  customerId: string;
  name: string;
  category: GoalCategory;
  targetAmount: number;
  targetDate: string;
  currentAmount: number;
  requiredMonthlyContribution: number;
  suggestedAllocation: AssetAllocation;
  probabilityOfSuccess: number; // 0-100
  status: 'active' | 'paused' | 'achieved' | 'abandoned';
  priorityRank: number;
  createdAt: string;
  planLastRecalculatedAt: string;
  milestones: GoalMilestone[];
  contributions: GoalContribution[];
}

export type GoalCategory = 'education' | 'retirement' | 'home' | 'vehicle' | 'emergency' | 'wedding' | 'travel' | 'health' | 'custom';

export interface GoalMilestone {
  percentage: number;
  label: string;
  reachedAt: string | null;
}

export interface GoalContribution {
  date: string;
  amount: number;
}

export interface AssetAllocation {
  equity: number;
  debt: number;
  gold: number;
  cash: number;
  [key: string]: number;
}

// ── Recommendation ──────────────────────────────────────────

export interface Recommendation {
  recommendationId: string;
  customerId: string;
  module: AIModule;
  type: RecommendationType;
  title: string;
  signals: string[];
  reasoningChain: ReasoningChain;
  confidenceScore: number; // 0-100
  confidenceBand: 'low' | 'medium' | 'high';
  narrativeText: string;
  status: 'new' | 'viewed' | 'accepted' | 'dismissed';
  createdAt: string;
  expiresAt: string;
  priority: number;
  actionLabel?: string;
  actionRoute?: string;
}

export type AIModule =
  | 'investment_advisor' | 'goal_planner' | 'risk_analyzer' | 'budget_advisor'
  | 'savings_optimizer' | 'retirement_planner' | 'tax_planner' | 'emergency_fund'
  | 'debt_optimizer' | 'portfolio_health' | 'financial_habits' | 'financial_coach';

export type RecommendationType =
  | 'rebalance' | 'savings_redirect' | 'goal_adjustment' | 'spending_alert'
  | 'market_update' | 'risk_drift' | 'emergency_fund_gap' | 'debt_payoff'
  | 'tax_optimization' | 'milestone_celebration' | 'general';

export interface ReasoningChain {
  signals: { name: string; value: string }[];
  steps: string[];
  conclusion: string;
}

// ── Chat ────────────────────────────────────────────────────

export interface ChatSession {
  sessionId: string;
  customerId: string;
  startedAt: string;
  lastMessageAt: string;
  messageCount: number;
}

export interface ChatMessage {
  messageId: string;
  sessionId: string;
  customerId: string;
  role: 'user' | 'assistant';
  text: string;
  groundingDataRef: string | null;
  intent?: string;
  createdAt: string;
}

// ── Notification ────────────────────────────────────────────

export interface Notification {
  notificationId: string;
  customerId: string;
  category: 'goals' | 'market' | 'spending' | 'rm' | 'system';
  title: string;
  body: string;
  linkedEntityRef: string | null;
  linkedRoute?: string;
  read: boolean;
  priority: 'low' | 'medium' | 'high' | 'critical';
  createdAt: string;
}

// ── Report ──────────────────────────────────────────────────

export interface Report {
  reportId: string;
  customerId: string;
  period: string; // e.g. '2026-06'
  type: 'monthly' | 'yearly';
  sections: ReportSection[];
  narrativeSummary: string;
  generatedAt: string;
}

export interface ReportSection {
  title: string;
  type: 'overview' | 'spending' | 'portfolio' | 'goals';
  data: Record<string, unknown>;
  narrative: string;
}

// ── Risk Profile ────────────────────────────────────────────

export interface RiskProfile {
  profileId: string;
  customerId: string;
  statedRiskLevel: RiskLevel;
  revealedRiskSignals: RiskSignal[];
  currentEffectiveLevel: RiskLevel;
  lastAssessedAt: string;
  assessmentTrigger: 'onboarding' | 'retake' | 'ai-flagged-drift';
  answers: RiskProfileAnswer[];
}

export type RiskLevel = 'very_low' | 'low' | 'moderate' | 'moderate_high' | 'high';

export interface RiskSignal {
  type: string;
  description: string;
  detectedAt: string;
  impact: 'increases' | 'decreases';
}

export interface RiskProfileAnswer {
  questionId: string;
  question: string;
  selectedOption: string;
  riskWeight: number;
}

// ── Settings ────────────────────────────────────────────────

export interface UserSettings {
  customerId: string;
  notificationFrequencyCap: number; // max per week
  language: 'en' | 'hi';
  accessibilityMode: boolean;
  rmContactVisible: boolean;
  darkMode: boolean;
}

// ── Model Portfolio ─────────────────────────────────────────

export interface ModelPortfolio {
  templateId: string;
  name: string;
  riskLevel: RiskLevel;
  description: string;
  allocation: AssetAllocation;
  expectedReturnRange: { min: number; max: number };
  suitableForHorizons: string[];
}

// ── Product Catalog ─────────────────────────────────────────

export interface Product {
  productId: string;
  name: string;
  type: 'mutual_fund' | 'fd' | 'gold_etf' | 'ppf' | 'nps' | 'scss' | 'elss' | 'bonds' | 'equity';
  assetClass: 'equity' | 'debt' | 'gold' | 'cash';
  riskLevel: RiskLevel;
  expectedReturn: number; // annualized %
  minInvestment: number;
  lockInPeriod?: number; // months
  taxBenefit80C: boolean;
  description: string;
}

// ── Financial Wellness Score ────────────────────────────────

export interface WellnessScore {
  overall: number; // 0-100
  savingsRate: { score: number; value: number };
  goalConsistency: { score: number; value: number };
  spendingVolatility: { score: number; value: number };
  emergencyFundCoverage: { score: number; value: number };
  debtRatio: { score: number; value: number };
  trend: 'improving' | 'stable' | 'declining';
}

// ── Spending Breakdown ──────────────────────────────────────

export interface SpendingBreakdown {
  category: TransactionCategory;
  amount: number;
  percentage: number;
  previousMonthAmount: number;
  changePercent: number;
  isAnomaly: boolean;
}

// ── Customer Snapshot (used for AI grounding) ───────────────

export interface CustomerSnapshot {
  customer: Customer;
  netWorth: number;
  totalAssets: number;
  totalLiabilities: number;
  accounts: Account[];
  investments: Investment[];
  goals: Goal[];
  riskProfile: RiskProfile;
  recentSpending: SpendingBreakdown[];
  wellnessScore: WellnessScore;
  monthlyIncome: number;
  monthlySavings: number;
}

// ── Risk Profiling Question ─────────────────────────────────

export interface RiskQuestion {
  id: string;
  scenario: string;
  options: RiskOption[];
}

export interface RiskOption {
  label: string;
  riskWeight: number; // 1-5 (1 = very conservative, 5 = aggressive)
}
