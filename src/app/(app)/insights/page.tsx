'use client';
import { useApp } from '@/context/AppContext';
import { useMemo } from 'react';
import { motion } from 'motion/react';
import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer, Tooltip, Cell } from 'recharts';
import { TrendingUp, TrendingDown, AlertTriangle, Lock, ShoppingBag } from 'lucide-react';
import { computeFinancialSnapshot } from '@/lib/calculations/financialSnapshot';

const fmt = (n: number) => new Intl.NumberFormat('en-IN', { maximumFractionDigits: 0 }).format(n);

const CATEGORY_COLORS: Record<string, string> = {
  rent: '#3B82F6', emi: '#DC2626', insurance: '#06B6D4', utilities: '#6366F1',
  food_delivery: '#F59E0B', groceries: '#10B981', shopping: '#EC4899',
  entertainment: '#8B5CF6', transportation: '#14B8A6', subscriptions: '#F97316',
  dining: '#EF4444', healthcare: '#059669', education: '#7C3AED',
  fuel: '#84CC16', atm_withdrawal: '#94A3B8', other: '#CBD5E1',
};

export default function InsightsPage() {
  const { personaData } = useApp();
  const snapshot = useMemo(() => personaData ? computeFinancialSnapshot(personaData) : null, [personaData]);

  if (!snapshot) return null;
  const s = snapshot;

  const chartData = s.discretionarySpending.slice(0, 8).map(b => ({
    name: b.label.length > 12 ? b.label.substring(0, 12) + '..' : b.label,
    amount: b.amount,
    color: b.isAnomaly ? '#DC6B6B' : (CATEGORY_COLORS[b.category] || '#94A3B8'),
  }));

  return (
    <div className="page-container">
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
        <div className="page-header">
          <h1 className="page-title">Spending Insights</h1>
          <span className="badge badge-neutral">June 2026</span>
        </div>
      </motion.div>

      {/* Total Spending Card */}
      <motion.div
        className="card mb-4"
        initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
        style={{ background: 'linear-gradient(135deg, var(--neutral-50), white)' }}
      >
        <p className="text-xs text-muted" style={{ textTransform: 'uppercase', letterSpacing: '0.05em' }}>Total Spending This Month</p>
        <p className="tabular-nums" style={{ fontSize: 'var(--text-3xl)', fontWeight: 700, color: 'var(--neutral-900)', marginTop: 4 }}>
          ₹{fmt(s.currentMonthSpending)}
        </p>
        <div className="flex items-center gap-3 mt-2">
          <div className="flex items-center gap-1">
            {s.spendingChangePercent >= 0 ? <TrendingUp size={14} color="var(--error)" /> : <TrendingDown size={14} color="var(--success)" />}
            <span className="text-xs font-medium" style={{ color: s.spendingChangePercent >= 0 ? 'var(--error)' : 'var(--success)' }}>
              {s.spendingChangePercent >= 0 ? '+' : ''}{s.spendingChangePercent}% vs last month
            </span>
          </div>
          <span className="text-xs text-muted">·</span>
          <span className="text-xs font-medium" style={{ color: s.savingsRate >= 20 ? 'var(--success)' : s.savingsRate >= 10 ? 'var(--warning)' : 'var(--error)' }}>
            {s.savingsRate}% savings rate
          </span>
        </div>
      </motion.div>

      {/* Fixed vs Discretionary Split */}
      <motion.div
        className="flex gap-3 mb-4"
        initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }}
      >
        <div className="card" style={{ flex: 1, padding: 'var(--space-3)' }}>
          <div className="flex items-center gap-2 mb-2">
            <Lock size={14} color="var(--info)" />
            <span className="text-xs font-semibold" style={{ color: 'var(--neutral-700)' }}>Fixed Costs</span>
          </div>
          <p className="text-lg font-bold tabular-nums">₹{fmt(s.totalFixedCosts)}</p>
          <p className="text-xs text-muted">{s.currentMonthSpending > 0 ? Math.round(s.totalFixedCosts / s.currentMonthSpending * 100) : 0}% of total</p>
          <div style={{ marginTop: 'var(--space-2)' }}>
            {s.fixedCosts.map(f => (
              <div key={f.category} className="flex items-center justify-between" style={{ padding: '2px 0' }}>
                <span className="text-xs text-muted">{f.label}</span>
                <span className="text-xs tabular-nums font-medium">₹{fmt(f.amount)}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="card" style={{ flex: 1, padding: 'var(--space-3)' }}>
          <div className="flex items-center gap-2 mb-2">
            <ShoppingBag size={14} color="var(--warning)" />
            <span className="text-xs font-semibold" style={{ color: 'var(--neutral-700)' }}>Discretionary</span>
          </div>
          <p className="text-lg font-bold tabular-nums">₹{fmt(s.totalDiscretionary)}</p>
          <p className="text-xs text-muted">{s.currentMonthSpending > 0 ? Math.round(s.totalDiscretionary / s.currentMonthSpending * 100) : 0}% of total</p>
          <p className="text-xs mt-2" style={{ color: 'var(--primary-600)' }}>
            {s.discretionarySpending.filter(d => d.isAnomaly).length} unusual spikes detected
          </p>
        </div>
      </motion.div>

      {/* Anomaly Alerts */}
      {s.currentMonthBreakdown.filter(b => b.isAnomaly).length > 0 && (
        <motion.div className="mb-4" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <AlertTriangle size={16} color="var(--warning)" /> Unusual Spending
          </h4>
          <div className="flex flex-col gap-2">
            {s.currentMonthBreakdown.filter(b => b.isAnomaly).map(a => (
              <div key={a.category} className="card" style={{ padding: 'var(--space-3) var(--space-4)', borderLeft: '3px solid var(--warning)' }}>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium">{a.label}</p>
                    <p className="text-xs text-muted">₹{fmt(a.amount)} vs prev ₹{fmt(a.prevAmount)}</p>
                  </div>
                  <span className="badge badge-warning">+{a.change}%</span>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      )}

      {/* Discretionary Bar Chart */}
      {chartData.length > 0 && (
        <motion.div className="card mb-4" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 }}>
          <h4 className="text-sm font-semibold mb-4">Discretionary Spending by Category</h4>
          <div style={{ width: '100%', height: 250 }}>
            <ResponsiveContainer>
              <BarChart data={chartData} layout="vertical" margin={{ left: 5, right: 10, top: 5, bottom: 5 }}>
                <XAxis type="number" tickFormatter={(v: number) => `₹${Math.round(v / 1000)}k`} fontSize={11} />
                <YAxis type="category" dataKey="name" fontSize={11} width={85} />
                <Tooltip formatter={(v) => [`₹${fmt(Number(v))}`, 'Amount']} />
                <Bar dataKey="amount" radius={[0, 4, 4, 0]} barSize={20}>
                  {chartData.map((entry, i) => <Cell key={i} fill={entry.color} />)}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </motion.div>
      )}

      {/* All Categories Breakdown */}
      <motion.section initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35 }}>
        <h4 className="text-sm font-semibold mb-3">All Categories</h4>
        <div className="flex flex-col gap-2">
          {s.currentMonthBreakdown.map((b, i) => (
            <motion.div
              key={b.category}
              className="flex items-center justify-between"
              style={{ padding: 'var(--space-3) 0', borderBottom: i < s.currentMonthBreakdown.length - 1 ? '1px solid var(--neutral-100)' : 'none' }}
              initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.35 + i * 0.03 }}
            >
              <div className="flex items-center gap-3">
                <div style={{ width: 10, height: 10, borderRadius: 3, background: b.isAnomaly ? 'var(--error)' : (CATEGORY_COLORS[b.category] || '#94A3B8') }} />
                <div>
                  <p className="text-sm font-medium">{b.label}</p>
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-muted">{b.pct}% of total</span>
                    {b.isFixed && <span className="text-xs" style={{ color: 'var(--info)', fontSize: '0.6rem' }}>FIXED</span>}
                  </div>
                </div>
              </div>
              <div style={{ textAlign: 'right' }}>
                <p className="text-sm font-semibold tabular-nums">₹{fmt(b.amount)}</p>
                {b.prevAmount > 0 && (
                  <p className="text-xs tabular-nums" style={{ color: b.change > 0 ? 'var(--error)' : 'var(--success)' }}>
                    {b.change > 0 ? '+' : ''}{b.change}%
                  </p>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </motion.section>
    </div>
  );
}
