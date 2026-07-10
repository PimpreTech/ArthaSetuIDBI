# ArthaSetu — Architecture Decisions

## 1. Goal-Linked Contributions Tracking

**Decision:** Contribution-sum approach.

Each goal's `currentAmount` = sum of its `contributions[].amount` entries — what the user actually contributed toward that specific goal. It is NOT a percentage of total portfolio.

**Rationale:**
- Simpler, more transparent — users understand "I put ₹60,000 toward retirement" better than "14.2% of your portfolio is tagged to retirement"
- Avoids circular dependency (which investment belongs to which goal?)
- Prevents the bug where Arjun's ₹5.1Cr portfolio made his ₹3Cr retirement goal show as 170% funded

**Impact:** `financialSnapshot.ts` → `processGoal()` uses `Math.min(goal.currentAmount, goal.targetAmount)` to cap progress at 100%.

---

## 2. Single Source of Truth (Financial Snapshot)

**Decision:** All derived metrics computed once in `financialSnapshot.ts`, consumed via `useMemo` on every screen.

**What this eliminates:**
- Dashboard and Chat showing different "Monthly Expenses" (was ₹2,17,980 vs ₹2,21,438)
- Dashboard inline wellness formula (hardcoded to ~100) vs actual `calculateFinancialWellnessScore()`
- Independent spending computations across 3 screens

**Rule:** No screen ever calls `transactions.filter().reduce()` directly. All numbers flow from `computeFinancialSnapshot()`.

---

## 3. Asset Allocation — Full Class Support

**Decision:** `computeFullAllocation()` returns ALL asset classes found in the data, not just the 4 traditional ones.

**Supported:** equity, debt, gold, cash, real_estate, alternative

**Normalization:** If rounding causes percentages to not sum to 100, the largest bucket is adjusted. This ensures the donut chart always shows a complete picture.

---

## 4. Avatar Design — "Artha"

**Decision:** Abstract geometric SVG avatar (teal circle with minimal eyes/smile), not photorealistic.

**Name:** "Artha" (from ArthaSetu — means "wealth/purpose" in Sanskrit)
**Personality:** "Thoughtful, data-driven, always learning"

**States:** idle (breathing animation), thinking (pulsing rings), speaking (waveform bars)

**Rationale:** Per blueprint Section 10.13/15 — no photorealistic faces. Abstract design is more inclusive and avoids uncanny valley. SVG keeps bundle size minimal.

---

## 5. Insight Confidence Formula

**Decision:** `confidence = dataCompleteness × signalStrength × recency`

- **dataCompleteness:** How much data backs the insight (0.5–0.95)
- **signalStrength:** How far the metric deviates from ideal (0.0–1.0)  
- **recency:** How fresh is the data (always 1.0 for seed data, would decay for stale data)

**Result range:** 30–95 (never 100 — AI should never express absolute certainty)

---

## 6. Spending Chart — Fixed vs Discretionary Split

**Decision:** Split spending into "Fixed Costs" (rent, EMI, insurance, utilities) and "Discretionary" (everything else). The bar chart only shows discretionary categories.

**Rationale:** Rent at 90% of total made every other category invisible. The split serves the problem statement better: "absence of comprehensive spending habits" — users need to see where their *controllable* spending goes, not just that rent is expensive.

---

## 7. AI Responses — Deterministic with Persona Branching

**Decision:** All AI chat responses are deterministic (no LLM API calls in MVP). Responses branch on:
- Persona segment (mass/affluent/HNI)
- Risk level (very_low → high)
- Age (investment horizon)
- Communication tone preference

**Rationale:** Compliance-critical financial numbers must never come from an LLM. The deterministic engine ensures auditability. A future "Explain this" button can optionally call Gemini for natural language elaboration.
