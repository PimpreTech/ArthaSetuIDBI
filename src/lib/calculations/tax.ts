import {
  OLD_REGIME_SLABS,
  NEW_REGIME_SLABS,
  OLD_REGIME_STANDARD_DEDUCTION,
  NEW_REGIME_STANDARD_DEDUCTION,
  HEALTH_EDUCATION_CESS,
  OLD_REGIME_REBATE_LIMIT,
  OLD_REGIME_REBATE_AMOUNT,
  NEW_REGIME_REBATE_LIMIT,
  NEW_REGIME_REBATE_AMOUNT,
  type TaxSlab,
} from '../constants/tax-slabs';

export interface TaxDeductions {
  section80C: number;       // EPF, PPF, ELSS, LIC, etc.
  section80D: number;       // Health insurance
  section80CCD_1B: number;  // NPS additional
  hra: number;              // HRA exemption
  homeLoanInterest: number; // Section 24
  otherDeductions: number;
}

export interface TaxResult {
  grossIncome: number;
  taxableIncome: number;
  taxBeforeCess: number;
  cess: number;
  totalTax: number;
  effectiveRate: number;
  slabBreakdown: { slab: string; taxableAmount: number; tax: number }[];
}

function calculateTaxFromSlabs(taxableIncome: number, slabs: TaxSlab[]): {
  tax: number;
  breakdown: { slab: string; taxableAmount: number; tax: number }[];
} {
  let remaining = taxableIncome;
  let totalTax = 0;
  const breakdown: { slab: string; taxableAmount: number; tax: number }[] = [];

  for (const slab of slabs) {
    if (remaining <= 0) break;

    const slabWidth = slab.to !== null ? slab.to - slab.from + 1 : remaining;
    const taxableInSlab = Math.min(remaining, slabWidth);
    const taxInSlab = taxableInSlab * slab.rate / 100;

    if (taxableInSlab > 0) {
      breakdown.push({
        slab: slab.to !== null
          ? `₹${slab.from.toLocaleString('en-IN')} - ₹${slab.to.toLocaleString('en-IN')}`
          : `Above ₹${slab.from.toLocaleString('en-IN')}`,
        taxableAmount: taxableInSlab,
        tax: Math.round(taxInSlab),
      });
    }

    totalTax += taxInSlab;
    remaining -= taxableInSlab;
  }

  return { tax: Math.round(totalTax), breakdown };
}

/**
 * Calculate tax under old regime
 */
export function calculateTaxOldRegime(
  grossIncome: number,
  deductions: TaxDeductions
): TaxResult {
  const totalDeductions = deductions.section80C + deductions.section80D +
    deductions.section80CCD_1B + deductions.hra + deductions.homeLoanInterest +
    deductions.otherDeductions + OLD_REGIME_STANDARD_DEDUCTION;

  const taxableIncome = Math.max(0, grossIncome - totalDeductions);
  const { tax, breakdown } = calculateTaxFromSlabs(taxableIncome, OLD_REGIME_SLABS);

  // Apply rebate u/s 87A
  let taxAfterRebate = tax;
  if (taxableIncome <= OLD_REGIME_REBATE_LIMIT) {
    taxAfterRebate = Math.max(0, tax - OLD_REGIME_REBATE_AMOUNT);
  }

  const cess = Math.round(taxAfterRebate * HEALTH_EDUCATION_CESS / 100);
  const totalTax = taxAfterRebate + cess;

  return {
    grossIncome,
    taxableIncome,
    taxBeforeCess: taxAfterRebate,
    cess,
    totalTax,
    effectiveRate: grossIncome > 0 ? Math.round(totalTax / grossIncome * 10000) / 100 : 0,
    slabBreakdown: breakdown,
  };
}

/**
 * Calculate tax under new regime
 */
export function calculateTaxNewRegime(grossIncome: number): TaxResult {
  const taxableIncome = Math.max(0, grossIncome - NEW_REGIME_STANDARD_DEDUCTION);
  const { tax, breakdown } = calculateTaxFromSlabs(taxableIncome, NEW_REGIME_SLABS);

  let taxAfterRebate = tax;
  if (taxableIncome <= NEW_REGIME_REBATE_LIMIT) {
    taxAfterRebate = Math.max(0, tax - NEW_REGIME_REBATE_AMOUNT);
  }

  const cess = Math.round(taxAfterRebate * HEALTH_EDUCATION_CESS / 100);
  const totalTax = taxAfterRebate + cess;

  return {
    grossIncome,
    taxableIncome,
    taxBeforeCess: taxAfterRebate,
    cess,
    totalTax,
    effectiveRate: grossIncome > 0 ? Math.round(totalTax / grossIncome * 10000) / 100 : 0,
    slabBreakdown: breakdown,
  };
}

/**
 * Compare both tax regimes and recommend the better one
 */
export function compareTaxRegimes(
  grossIncome: number,
  deductions: TaxDeductions
): {
  oldRegime: TaxResult;
  newRegime: TaxResult;
  recommendation: 'old' | 'new';
  savings: number;
} {
  const oldRegime = calculateTaxOldRegime(grossIncome, deductions);
  const newRegime = calculateTaxNewRegime(grossIncome);
  const recommendation = oldRegime.totalTax <= newRegime.totalTax ? 'old' : 'new';
  const savings = Math.abs(oldRegime.totalTax - newRegime.totalTax);

  return { oldRegime, newRegime, recommendation, savings };
}
