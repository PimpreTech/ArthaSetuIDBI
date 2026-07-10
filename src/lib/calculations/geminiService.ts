/**
 * geminiService.ts — Real Gemini AI integration for ArthaSetu
 * 
 * Architecture: Deterministic numbers from financialSnapshot → Gemini narrates them naturally.
 * The AI never invents numbers — it receives pre-computed data and explains it conversationally.
 * This ensures compliance (auditable numbers) while delivering genuinely AI-powered responses.
 */
import { GoogleGenerativeAI } from '@google/generative-ai';
import type { FinancialSnapshot } from './financialSnapshot';

const API_KEY = process.env.NEXT_PUBLIC_GEMINI_API_KEY || '';

let genAI: GoogleGenerativeAI | null = null;

function getClient() {
  if (!genAI && API_KEY) {
    genAI = new GoogleGenerativeAI(API_KEY);
  }
  return genAI;
}

function buildSystemPrompt(s: FinancialSnapshot): string {
  const allocStr = Object.entries(s.allocation)
    .filter(([, v]) => v > 0)
    .map(([k, v]) => `${k}: ${v}%`)
    .join(', ');

  const goalsStr = s.processedGoals.map(pg => {
    if (pg.isAchieved) return `- ${pg.goal.name}: ACHIEVED ✅`;
    return `- ${pg.goal.name}: ${pg.progressPercent}% complete, ${pg.pacePercent}% pace, needs ₹${pg.goal.requiredMonthlyContribution}/mo, ${pg.monthsRemaining} months left`;
  }).join('\n');

  const topSpending = s.discretionarySpending.slice(0, 6).map(c =>
    `- ${c.label}: ₹${c.amount} (${c.change > 0 ? '+' : ''}${c.change}% vs last month)${c.isAnomaly ? ' ⚠️ ANOMALY' : ''}`
  ).join('\n');

  const toneGuide = s.tone === 'casual'
    ? 'Use friendly, casual Hindi-English tone. Simple language, no jargon. Use emojis sparingly.'
    : s.tone === 'formal'
    ? 'Use professional, formal tone. Sophisticated financial vocabulary appropriate for experienced investors.'
    : s.tone === 'detailed'
    ? 'Be thorough and educational. Explain concepts clearly with examples. Patient and informative.'
    : 'Be concise and direct. Key numbers first, brief explanation after.';

  const ageContext = s.age < 25
    ? 'This is a young, early-career person. Focus on building habits, education, starting small. Never assume financial literacy.'
    : s.age < 35
    ? 'Working professional in wealth-building phase. Balance between goals, lifestyle, and investing.'
    : s.age < 50
    ? 'Mid-career. Focus on goal acceleration, tax optimization, and portfolio sophistication.'
    : s.age < 60
    ? 'Pre-retirement. Focus on capital preservation, income generation, and retirement readiness.'
    : 'Retired. Focus on capital safety, regular income, healthcare costs, and legacy planning.';

  return `You are Artha, the AI wealth advisor for ArthaSetu (powered by IDBI Bank). 

IDENTITY: You are warm, data-driven, and trustworthy. You speak as a knowledgeable financial advisor who genuinely cares about the customer's financial wellbeing. You are NOT a chatbot — you are a wealth advisor who happens to communicate digitally.

CUSTOMER PROFILE:
- Name: ${s.firstName} | Age: ${s.age} | Segment: ${s.segment}
- Risk Level: ${s.riskLevel}
- ${ageContext}

FINANCIAL DATA (use ONLY these numbers, never invent figures):
- Net Worth: ₹${fmt(s.netWorth)} (Accounts: ₹${fmt(s.totalAccountBalance)} + Investments: ₹${fmt(s.totalInvestmentValue)})
- Monthly Income: ₹${fmt(s.monthlyIncome)}
- This Month's Spending: ₹${fmt(s.currentMonthSpending)} (${s.spendingChangePercent >= 0 ? '+' : ''}${s.spendingChangePercent}% vs last month)
- Fixed Costs: ₹${fmt(s.totalFixedCosts)} | Discretionary: ₹${fmt(s.totalDiscretionary)}
- Savings Rate: ${s.savingsRate}%
- Portfolio: ${s.hasInvestments ? `₹${fmt(s.totalInvestmentValue)} invested, ${s.portfolioReturns?.returnPercent}% returns` : 'No investments yet'}
- Asset Allocation: ${allocStr || 'N/A'}
- Emergency Fund: ${s.emergencyFundMonths.toFixed(1)} months (target: 6 months)
- Wellness Score: ${s.wellnessScore.overall}/100

GOALS:
${goalsStr || 'No goals set yet'}

TOP DISCRETIONARY SPENDING:
${topSpending || 'No spending data'}

ANOMALIES: ${s.currentMonthBreakdown.filter(b => b.isAnomaly).map(b => `${b.label} +${b.change}%`).join(', ') || 'None'}

TONE: ${toneGuide}

RULES:
1. NEVER invent numbers. Only use the data provided above.
2. Always give SPECIFIC, ACTIONABLE advice — not generic platitudes.
3. When suggesting products, prefer IDBI Bank products (IDBI Flexi Cap Fund, IDBI Nifty 50 Index Fund, IDBI FDs, IDBI Liquid Fund).
4. Format responses with bold (**text**) for key numbers and bullet points for lists.
5. Keep responses under 250 words — concise and impactful.
6. If the customer asks something outside financial advisory, politely redirect.
7. Connect insights across spending AND investing when relevant — this is your unique superpower.
8. End important insights with a clear next-step recommendation.`;
}

const fmt = (n: number) => new Intl.NumberFormat('en-IN', { maximumFractionDigits: 0 }).format(n);

export async function generateGeminiResponse(
  userMessage: string,
  snapshot: FinancialSnapshot,
  chatHistory: { role: 'user' | 'model'; text: string }[]
): Promise<string> {
  const client = getClient();
  if (!client) {
    return fallbackResponse(userMessage, snapshot);
  }

  try {
    const model = client.getGenerativeModel({ model: 'gemini-2.0-flash' });

    const systemPrompt = buildSystemPrompt(snapshot);

    const contents = [
      { role: 'user' as const, parts: [{ text: systemPrompt + '\n\n---\nThe customer has just opened the chat. Greet them and provide a useful financial snapshot.' }] },
      { role: 'model' as const, parts: [{ text: 'Understood. I am Artha, the AI wealth advisor. I have the customer\'s complete financial data and will provide personalized, data-driven advice using only the numbers provided.' }] },
      ...chatHistory.map(msg => ({
        role: msg.role as 'user' | 'model',
        parts: [{ text: msg.text }],
      })),
      { role: 'user' as const, parts: [{ text: userMessage }] },
    ];

    const result = await model.generateContent({ contents });
    const response = result.response.text();

    return response || fallbackResponse(userMessage, snapshot);
  } catch (error) {
    console.error('Gemini API error:', error);
    return fallbackResponse(userMessage, snapshot);
  }
}

// Fallback to deterministic response if Gemini fails
function fallbackResponse(prompt: string, s: FinancialSnapshot): string {
  const p = prompt.toLowerCase();
  const name = s.firstName;

  if (p.includes('portfolio') || p.includes('invest')) {
    if (!s.hasInvestments) {
      return `${name}, you have no investments yet. Your savings of ₹${fmt(s.totalAccountBalance)} are losing value to inflation at ~6%/year.\n\nI'd recommend starting with:\n1. **Emergency Fund** — ₹${fmt(s.emergencyFundTarget)} in IDBI Liquid Fund\n2. **First SIP** — ₹${fmt(Math.round(s.monthlyIncome * 0.1))}/month in IDBI Nifty 50 Index Fund\n\nSmall steps, big impact over time.`;
    }
    const r = s.portfolioReturns!;
    const allocStr = Object.entries(s.allocation).filter(([, v]) => v > 0).map(([k, v]) => `${k}: ${v}%`).join(' · ');
    return `**Portfolio:** ₹${fmt(r.totalCurrent)} (${r.returnPercent >= 0 ? '+' : ''}${r.returnPercent}% returns)\n**Invested:** ₹${fmt(r.totalInvested)}\n**Allocation:** ${allocStr}\n\n${r.returnPercent > 10 ? 'Strong performance!' : 'Steady growth. Consider reviewing allocation.'}`;
  }

  if (p.includes('spend') || p.includes('expense') || p.includes('budget')) {
    return `**This month:** ₹${fmt(s.currentMonthSpending)} (${s.spendingChangePercent >= 0 ? '+' : ''}${s.spendingChangePercent}% vs last month)\n**Fixed:** ₹${fmt(s.totalFixedCosts)} | **Discretionary:** ₹${fmt(s.totalDiscretionary)}\n**Savings rate:** ${s.savingsRate}%\n\n${s.savingsRate < 20 ? '⚠️ Below recommended 20%. Review discretionary spending.' : '✅ Healthy savings rate!'}`;
  }

  return `${name}, I'm Artha, your AI wealth advisor.\n\n💰 **Net Worth:** ₹${fmt(s.netWorth)}\n📊 **Savings Rate:** ${s.savingsRate}%\n⚡ **Wellness:** ${s.wellnessScore.overall}/100\n\nWhat would you like to explore?`;
}
