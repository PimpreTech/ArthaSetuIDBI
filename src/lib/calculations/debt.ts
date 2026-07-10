export interface Debt {
  id: string;
  name: string;
  balance: number;
  interestRate: number; // annual %
  minimumPayment: number;
}

export interface PayoffStep {
  month: number;
  debtId: string;
  debtName: string;
  payment: number;
  principalPaid: number;
  interestPaid: number;
  remainingBalance: number;
}

/**
 * Calculate debt payoff using avalanche method (highest interest first)
 */
export function calculateAvalanchePayoff(
  debts: Debt[],
  extraMonthlyPayment: number = 0
): { totalInterestPaid: number; monthsToPayoff: number; steps: PayoffStep[] } {
  return calculatePayoff([...debts].sort((a, b) => b.interestRate - a.interestRate), extraMonthlyPayment);
}

/**
 * Calculate debt payoff using snowball method (lowest balance first)
 */
export function calculateSnowballPayoff(
  debts: Debt[],
  extraMonthlyPayment: number = 0
): { totalInterestPaid: number; monthsToPayoff: number; steps: PayoffStep[] } {
  return calculatePayoff([...debts].sort((a, b) => a.balance - b.balance), extraMonthlyPayment);
}

function calculatePayoff(
  orderedDebts: Debt[],
  extraPayment: number
): { totalInterestPaid: number; monthsToPayoff: number; steps: PayoffStep[] } {
  const balances = new Map(orderedDebts.map(d => [d.id, d.balance]));
  let totalInterest = 0;
  let month = 0;
  const steps: PayoffStep[] = [];
  const maxMonths = 360; // safety limit

  while (Array.from(balances.values()).some(b => b > 0) && month < maxMonths) {
    month++;
    let availableExtra = extraPayment;

    for (const debt of orderedDebts) {
      const balance = balances.get(debt.id) || 0;
      if (balance <= 0) continue;

      const monthlyInterest = balance * (debt.interestRate / 100 / 12);
      const isFirstActiveDebt = orderedDebts.findIndex(d => (balances.get(d.id) || 0) > 0) === orderedDebts.indexOf(debt);
      let payment = debt.minimumPayment + (isFirstActiveDebt ? availableExtra : 0);
      payment = Math.min(payment, balance + monthlyInterest);

      const principalPaid = payment - monthlyInterest;
      const newBalance = Math.max(0, balance - principalPaid);

      totalInterest += monthlyInterest;
      balances.set(debt.id, newBalance);

      if (month % 6 === 0 || newBalance === 0) {
        steps.push({
          month,
          debtId: debt.id,
          debtName: debt.name,
          payment: Math.round(payment),
          principalPaid: Math.round(principalPaid),
          interestPaid: Math.round(monthlyInterest),
          remainingBalance: Math.round(newBalance),
        });
      }
    }
  }

  return {
    totalInterestPaid: Math.round(totalInterest),
    monthsToPayoff: month,
    steps,
  };
}

/**
 * Compare avalanche vs snowball and show interest saved
 */
export function comparePayoffStrategies(
  debts: Debt[],
  extraMonthlyPayment: number = 0
): {
  avalanche: { totalInterest: number; months: number };
  snowball: { totalInterest: number; months: number };
  interestSaved: number;
  timeSaved: number;
  recommended: 'avalanche' | 'snowball';
} {
  const avalanche = calculateAvalanchePayoff(debts, extraMonthlyPayment);
  const snowball = calculateSnowballPayoff(debts, extraMonthlyPayment);

  return {
    avalanche: { totalInterest: avalanche.totalInterestPaid, months: avalanche.monthsToPayoff },
    snowball: { totalInterest: snowball.totalInterestPaid, months: snowball.monthsToPayoff },
    interestSaved: snowball.totalInterestPaid - avalanche.totalInterestPaid,
    timeSaved: snowball.monthsToPayoff - avalanche.monthsToPayoff,
    recommended: 'avalanche', // mathematically optimal
  };
}
