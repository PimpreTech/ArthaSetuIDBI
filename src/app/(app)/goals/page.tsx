'use client';
import { useApp } from '@/context/AppContext';
import { useMemo } from 'react';
import { motion } from 'motion/react';
import Link from 'next/link';
import { Plus } from 'lucide-react';
import { computeFinancialSnapshot } from '@/lib/calculations/financialSnapshot';

const fmt = (n: number) => new Intl.NumberFormat('en-IN', { maximumFractionDigits: 0 }).format(n);

const GOAL_EMOJIS: Record<string, string> = {
  education: '🎓', retirement: '🏖️', home: '🏠', vehicle: '🚗',
  emergency: '🛡️', wedding: '💒', travel: '✈️', health: '🏥', custom: '🎯',
};

export default function GoalsPage() {
  const { personaData } = useApp();
  const snapshot = useMemo(() => personaData ? computeFinancialSnapshot(personaData) : null, [personaData]);

  if (!snapshot) return null;
  const s = snapshot;

  return (
    <div className="page-container">
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
        <div className="page-header">
          <h1 className="page-title">Your Goals</h1>
          <button className="btn btn-primary btn-sm">
            <Plus size={16} /> Add Goal
          </button>
        </div>
      </motion.div>

      {s.processedGoals.length === 0 ? (
        <motion.div className="empty-state" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          <div className="empty-state-icon">🎯</div>
          <p className="empty-state-title">No goals yet</p>
          <p className="empty-state-text">Setting a financial goal is the first step. Let Artha help you plan.</p>
          <Link href="/chat" className="btn btn-primary mt-4">Plan with Artha</Link>
        </motion.div>
      ) : (
        <div className="flex flex-col gap-4">
          {s.processedGoals.map((pg, i) => {
            const g = pg.goal;
            const paceColor = pg.pacePercent >= 70 ? 'var(--success)' : pg.pacePercent >= 40 ? 'var(--warning)' : 'var(--error)';
            const paceBg = pg.pacePercent >= 70 ? 'var(--success-light)' : pg.pacePercent >= 40 ? 'var(--warning-light)' : 'var(--error-light)';
            const paceTextColor = pg.pacePercent >= 70 ? '#065F46' : pg.pacePercent >= 40 ? '#92400E' : '#991B1B';

            return (
              <motion.div
                key={g.goalId}
                className="card"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 + i * 0.08 }}
                style={{ padding: 'var(--space-5)' }}
              >
                <div className="flex items-start gap-3">
                  <span style={{ fontSize: '2rem' }}>{GOAL_EMOJIS[g.category] || '🎯'}</span>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div className="flex items-center justify-between">
                      <h4 className="text-sm font-semibold">{g.name}</h4>
                      {pg.isAchieved ? (
                        <span className="badge" style={{ background: 'var(--success-light)', color: '#065F46' }}>
                          Achieved! 🎉
                        </span>
                      ) : (
                        <span className="badge" style={{ background: paceBg, color: paceTextColor }}>
                          {pg.pacePercent}% pace
                        </span>
                      )}
                    </div>

                    {pg.isAchieved ? (
                      <p className="text-sm mt-2" style={{ color: 'var(--success)' }}>
                        Goal target of ₹{fmt(g.targetAmount)} has been reached! Consider setting a new goal.
                      </p>
                    ) : (
                      <>
                        <p className="text-xs text-muted mt-1">
                          Target: ₹{fmt(g.targetAmount)} · {pg.monthsRemaining} months left
                        </p>

                        {/* Progress bar */}
                        <div style={{ marginTop: 'var(--space-3)' }}>
                          <div className="flex justify-between mb-1">
                            <span className="text-xs tabular-nums font-medium">₹{fmt(Math.min(g.currentAmount, g.targetAmount))}</span>
                            <span className="text-xs tabular-nums text-muted">₹{fmt(g.targetAmount)}</span>
                          </div>
                          <div className="goal-progress-bar" style={{ height: 8 }}>
                            <div className="goal-progress-fill" style={{ width: `${pg.progressPercent}%`, background: `linear-gradient(90deg, ${paceColor}, ${paceColor})` }} />
                          </div>
                        </div>

                        {/* Monthly SIP needed */}
                        <div className="flex items-center justify-between mt-3" style={{ paddingTop: 'var(--space-3)', borderTop: '1px solid var(--neutral-100)' }}>
                          <div>
                            <p className="text-xs text-muted">Monthly SIP needed</p>
                            <p className="text-sm font-semibold tabular-nums">₹{fmt(g.requiredMonthlyContribution)}</p>
                          </div>
                          <div style={{ textAlign: 'right' }}>
                            <p className="text-xs text-muted">Actual contributions</p>
                            <p className="text-sm font-semibold tabular-nums">₹{fmt(Math.round(pg.contributionsTotal / Math.max(1, g.contributions.length)))}/mo</p>
                          </div>
                          <div style={{ textAlign: 'right' }}>
                            <p className="text-xs text-muted">Progress</p>
                            <p className="text-sm font-semibold tabular-nums" style={{ color: paceColor }}>{pg.progressPercent}%</p>
                          </div>
                        </div>
                      </>
                    )}

                    {/* Milestones */}
                    {g.milestones.length > 0 && !pg.isAchieved && (
                      <div className="flex gap-2 mt-3" style={{ flexWrap: 'wrap' }}>
                        {g.milestones.map((m, mi) => (
                          <span key={mi} className="text-xs" style={{
                            padding: '2px 8px', borderRadius: 'var(--radius-full)',
                            background: m.reachedAt ? 'var(--success-light)' : 'var(--neutral-100)',
                            color: m.reachedAt ? '#065F46' : 'var(--neutral-500)',
                          }}>
                            {m.reachedAt ? '✓' : '○'} {m.label}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      )}
    </div>
  );
}
