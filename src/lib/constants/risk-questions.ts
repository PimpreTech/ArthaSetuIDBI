// ─────────────────────────────────────────────────────────────
// ArthaSetu – Risk Profiling Questions
// Scenario-based adaptive risk assessment questionnaire.
// ─────────────────────────────────────────────────────────────

import type { RiskLevel, RiskQuestion } from '../types/index';

export const RISK_QUESTIONS: RiskQuestion[] = [
  {
    id: 'rq1',
    scenario:
      'Your portfolio drops 15% in a single month due to a market crash. What would you do?',
    options: [
      { label: 'Sell everything immediately to prevent further losses', riskWeight: 1 },
      { label: 'Sell some positions to reduce exposure', riskWeight: 2 },
      { label: 'Hold steady and wait for recovery', riskWeight: 3 },
      { label: 'Invest more to take advantage of lower prices', riskWeight: 5 },
    ],
  },
  {
    id: 'rq2',
    scenario:
      'You receive ₹5,00,000 as a bonus. How would you prefer to invest it?',
    options: [
      { label: 'Put it all in a Fixed Deposit for guaranteed returns', riskWeight: 1 },
      { label: 'Split between FD and debt mutual funds', riskWeight: 2 },
      { label: 'Invest in a balanced mix of equity and debt funds', riskWeight: 3 },
      { label: 'Put most of it into equity markets for high growth', riskWeight: 5 },
    ],
  },
  {
    id: 'rq3',
    scenario:
      'How would you feel if your investment value fluctuated by ±20% in a year?',
    options: [
      { label: 'Very uncomfortable — I cannot afford to lose any capital', riskWeight: 1 },
      { label: 'Somewhat uneasy — I prefer more stability', riskWeight: 2 },
      { label: 'I can handle it if my long-term goals are on track', riskWeight: 4 },
      { label: 'Completely fine — volatility is the price of high returns', riskWeight: 5 },
    ],
  },
  {
    id: 'rq4',
    scenario:
      'When do you expect to need the money you are investing?',
    options: [
      { label: 'Within 1-2 years', riskWeight: 1 },
      { label: 'In 3-5 years', riskWeight: 2 },
      { label: 'In 5-10 years', riskWeight: 4 },
      { label: 'More than 10 years from now', riskWeight: 5 },
    ],
  },
  {
    id: 'rq5',
    scenario:
      'Which best describes your current financial situation?',
    options: [
      { label: 'Living paycheck to paycheck with little savings', riskWeight: 1 },
      { label: 'Stable income with some savings, but still building security', riskWeight: 2 },
      { label: 'Comfortable with a healthy emergency fund and steady income', riskWeight: 4 },
      { label: 'Financially secure with multiple income sources and substantial savings', riskWeight: 5 },
    ],
  },
  {
    id: 'rq6',
    scenario:
      'A friend tells you about a stock that could double in value but also has a 40% chance of losing half its value. What do you do?',
    options: [
      { label: 'Ignore it completely — too risky', riskWeight: 1 },
      { label: 'Invest a very small amount I can afford to lose', riskWeight: 3 },
      { label: 'Research it and invest a meaningful portion if convinced', riskWeight: 4 },
      { label: 'Invest aggressively — the potential upside is worth the risk', riskWeight: 5 },
    ],
  },
  {
    id: 'rq7',
    scenario:
      'How do you primarily view investing?',
    options: [
      { label: 'A way to protect my money from inflation', riskWeight: 1 },
      { label: 'A way to steadily build wealth over time with minimal risk', riskWeight: 2 },
      { label: 'A balance between growing wealth and managing risk', riskWeight: 3 },
      { label: 'An opportunity to significantly grow my wealth, even if it means short-term losses', riskWeight: 5 },
    ],
  },
];

/**
 * Deterministic risk-level calculation from questionnaire answers.
 * Maps the average risk weight to one of five risk levels.
 */
export function calculateRiskLevel(
  answers: { questionId: string; riskWeight: number }[],
): { level: RiskLevel; score: number } {
  const totalWeight = answers.reduce((sum, a) => sum + a.riskWeight, 0);
  const avgWeight = totalWeight / answers.length;

  if (avgWeight <= 1.5) return { level: 'very_low', score: avgWeight };
  if (avgWeight <= 2.5) return { level: 'low', score: avgWeight };
  if (avgWeight <= 3.5) return { level: 'moderate', score: avgWeight };
  if (avgWeight <= 4.2) return { level: 'moderate_high', score: avgWeight };
  return { level: 'high', score: avgWeight };
}
