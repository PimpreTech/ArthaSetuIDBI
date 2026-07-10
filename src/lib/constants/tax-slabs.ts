// ─────────────────────────────────────────────────────────────
// ArthaSetu – Indian Income Tax Slabs (FY 2025-26)
// Deterministic constants for tax computation engine.
// ─────────────────────────────────────────────────────────────

export interface TaxSlab {
  from: number;
  to: number | null; // null = infinity
  rate: number;       // percentage
}

// ── Old Regime ──────────────────────────────────────────────

export const OLD_REGIME_SLABS: TaxSlab[] = [
  { from: 0, to: 250000, rate: 0 },
  { from: 250001, to: 500000, rate: 5 },
  { from: 500001, to: 1000000, rate: 20 },
  { from: 1000001, to: null, rate: 30 },
];

// ── New Regime ──────────────────────────────────────────────

export const NEW_REGIME_SLABS: TaxSlab[] = [
  { from: 0, to: 400000, rate: 0 },
  { from: 400001, to: 800000, rate: 5 },
  { from: 800001, to: 1200000, rate: 10 },
  { from: 1200001, to: 1600000, rate: 15 },
  { from: 1600001, to: 2000000, rate: 20 },
  { from: 2000001, to: 2400000, rate: 25 },
  { from: 2400001, to: null, rate: 30 },
];

// ── Standard Deductions ─────────────────────────────────────

export const NEW_REGIME_STANDARD_DEDUCTION = 75000;
export const OLD_REGIME_STANDARD_DEDUCTION = 50000;

// ── Section 80C ─────────────────────────────────────────────

export const SECTION_80C_LIMIT = 150000;

// ── Section 80D (Medical Insurance) ─────────────────────────

export const SECTION_80D_SELF = 25000;
export const SECTION_80D_PARENTS = 25000;
export const SECTION_80D_SENIOR_PARENTS = 50000;

// ── NPS Deduction 80CCD(1B) ─────────────────────────────────

export const NPS_80CCD_1B = 50000;

// ── Cess ────────────────────────────────────────────────────

export const HEALTH_EDUCATION_CESS = 4; // %

// ── Rebate u/s 87A ──────────────────────────────────────────

export const OLD_REGIME_REBATE_LIMIT = 500000;
export const NEW_REGIME_REBATE_LIMIT = 1200000;
export const OLD_REGIME_REBATE_AMOUNT = 12500;
export const NEW_REGIME_REBATE_AMOUNT = 60000; // updated for FY 2025-26
