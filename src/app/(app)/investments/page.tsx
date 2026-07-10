'use client';
import { useApp } from '@/context/AppContext';
import { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';
import { TrendingUp, TrendingDown, ChevronDown, ChevronUp } from 'lucide-react';
import { computeFinancialSnapshot } from '@/lib/calculations/financialSnapshot';
import { generateInsights } from '@/lib/calculations/insightEngine';

const fmt = (n: number) => new Intl.NumberFormat('en-IN', { maximumFractionDigits: 0 }).format(n);

const ALLOC_COLORS: Record<string, string> = {
  equity: '#0D9488', debt: '#3B82F6', gold: '#F59E0B', cash: '#64748B',
  real_estate: '#8B5CF6', alternative: '#EC4899',
};

const ALLOC_LABELS: Record<string, string> = {
  equity: 'Equity', debt: 'Debt', gold: 'Gold', cash: 'Cash',
  real_estate: 'Real Estate', alternative: 'Alternative',
};

export default function InvestmentsPage() {
  const { personaData } = useApp();
  const [expandedInsight, setExpandedInsight] = useState<string | null>(null);

  const snapshot = useMemo(() => personaData ? computeFinancialSnapshot(personaData) : null, [personaData]);
  const insights = useMemo(() => {
    if (!snapshot) return [];
    return generateInsights({ snapshot }).filter(i => i.module === 'portfolio_health' || i.module === 'investment_advisor');
  }, [snapshot]);

  if (!snapshot || !personaData) return null;
  const s = snapshot;

  if (!s.hasInvestments) {
    return (
      <div className="page-container">
        <h1 className="page-title mb-6">Investments</h1>
        <motion.div className="empty-state" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          <div className="empty-state-icon">📈</div>
          <p className="empty-state-title">Start your investment journey</p>
          <p className="empty-state-text">You have ₹{fmt(s.totalAccountBalance)} in savings. Even ₹{fmt(Math.round(s.monthlyIncome * 0.1))}/month in an index fund can grow significantly over time.</p>
        </motion.div>
      </div>
    );
  }

  const r = s.portfolioReturns!;
  const pieData = Object.entries(s.allocation)
    .filter(([, v]) => v > 0)
    .map(([cls, v]) => ({ name: ALLOC_LABELS[cls] || cls, value: v, color: ALLOC_COLORS[cls] || '#94A3B8' }));

  return (
    <div className="page-container">
      <motion.h1 className="page-title mb-6" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>Investments</motion.h1>

      {/* Portfolio Value Card */}
      <motion.div
        className="hero-card mb-6"
        initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
      >
        <p className="hero-label">Portfolio Value</p>
        <p className="hero-amount tabular-nums">₹{fmt(r.totalCurrent)}</p>
        <div className="hero-badges">
          <span className={`hero-change ${r.returnPercent >= 0 ? 'hero-change-positive' : 'hero-change-negative'}`}>
            {r.returnPercent >= 0 ? <TrendingUp size={12} /> : <TrendingDown size={12} />}
            {r.returnPercent >= 0 ? '+' : ''}{r.returnPercent}% · ₹{fmt(Math.abs(r.totalReturn))}
          </span>
          <span className="hero-change" style={{ background: 'rgba(255,255,255,0.15)', color: 'rgba(255,255,255,0.9)' }}>
            Invested: ₹{fmt(r.totalInvested)}
          </span>
        </div>
      </motion.div>

      {/* Portfolio Insights */}
      {insights.length > 0 && (
        <motion.div className="mb-6" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }}>
          {insights.slice(0, 2).map(rec => {
            const isExpanded = expandedInsight === rec.recommendationId;
            return (
              <div key={rec.recommendationId} className="recommendation-card mb-3">
                <div className="flex items-start gap-3">
                  <div className="recommendation-icon" style={{
                    background: rec.confidenceBand === 'high' ? 'var(--success-light)' : 'var(--warning-light)',
                    color: rec.confidenceBand === 'high' ? '#065F46' : '#92400E',
                  }}>⚖️</div>
                  <div style={{ flex: 1 }}>
                    <p className="text-sm font-semibold" style={{ lineHeight: 1.4 }}>{rec.title}</p>
                    <p className="text-xs text-muted mt-1">{rec.narrativeText}</p>
                    <button
                      className="btn-text text-xs mt-2"
                      onClick={() => setExpandedInsight(isExpanded ? null : rec.recommendationId)}
                      style={{ display: 'flex', alignItems: 'center', gap: 2, color: 'var(--primary-500)', cursor: 'pointer', border: 'none', background: 'none', padding: 0 }}
                    >
                      Why this? {isExpanded ? <ChevronUp size={12} /> : <ChevronDown size={12} />}
                    </button>
                    <AnimatePresence>
                      {isExpanded && (
                        <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} style={{ overflow: 'hidden' }}>
                          <div className="reasoning-chain">
                            <ol style={{ margin: 0, paddingLeft: 'var(--space-4)' }}>
                              {rec.reasoningChain.steps.map((step, i) => (
                                <li key={i} className="text-xs text-muted" style={{ marginBottom: 4 }}>{step}</li>
                              ))}
                            </ol>
                            <p className="text-xs font-medium mt-2" style={{ color: 'var(--primary-700)' }}>→ {rec.reasoningChain.conclusion}</p>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </div>
              </div>
            );
          })}
        </motion.div>
      )}

      {/* Asset Allocation */}
      <motion.div className="card mb-6" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
        <h4 className="text-sm font-semibold mb-4">Asset Allocation</h4>
        <div className="flex items-center gap-4">
          <div style={{ width: 150, height: 150 }}>
            <ResponsiveContainer>
              <PieChart>
                <Pie data={pieData} cx="50%" cy="50%" innerRadius={40} outerRadius={65} dataKey="value" strokeWidth={2} stroke="#fff">
                  {pieData.map((entry, i) => <Cell key={i} fill={entry.color} />)}
                </Pie>
                <Tooltip formatter={(val) => `${val}%`} />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="flex flex-col gap-2" style={{ flex: 1 }}>
            {pieData.map(entry => (
              <div key={entry.name} className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div style={{ width: 10, height: 10, borderRadius: 3, background: entry.color }} />
                  <span className="text-xs">{entry.name}</span>
                </div>
                <span className="text-xs font-semibold tabular-nums">{entry.value}%</span>
              </div>
            ))}
            <div className="flex items-center justify-between" style={{ borderTop: '1px solid var(--neutral-100)', paddingTop: 4, marginTop: 4 }}>
              <span className="text-xs font-semibold">Total</span>
              <span className="text-xs font-semibold tabular-nums">{pieData.reduce((s, e) => s + e.value, 0)}%</span>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Holdings */}
      <motion.section initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
        <h4 className="text-sm font-semibold mb-3">Holdings ({personaData.investments.length})</h4>
        <div className="flex flex-col gap-2">
          {personaData.investments.map((inv, i) => {
            const ret = inv.currentValue - inv.investedValue;
            const retPct = inv.investedValue > 0 ? Math.round(ret / inv.investedValue * 10000) / 100 : 0;
            return (
              <motion.div
                key={inv.investmentId}
                className="card"
                style={{ padding: 'var(--space-3) var(--space-4)' }}
                initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 + i * 0.05 }}
              >
                <div className="flex items-center justify-between">
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <p className="text-sm font-medium" style={{ whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{inv.instrumentName}</p>
                    <p className="text-xs text-muted">{inv.instrumentType.replace(/_/g, ' ')} · {inv.assetClass}</p>
                  </div>
                  <div style={{ textAlign: 'right', minWidth: 90 }}>
                    <p className="text-sm font-semibold tabular-nums">₹{fmt(inv.currentValue)}</p>
                    <p className="text-xs tabular-nums" style={{ color: ret >= 0 ? 'var(--success)' : 'var(--error)' }}>
                      {ret >= 0 ? '+' : ''}{retPct}%
                    </p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </motion.section>
    </div>
  );
}
