'use client';
import { useApp } from '@/context/AppContext';
import { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Bell, Wallet, Target, Calculator, FileText, ChevronRight, TrendingUp, TrendingDown, ChevronDown, ChevronUp, LogOut, Phone } from 'lucide-react';
import Link from 'next/link';
import { computeFinancialSnapshot } from '@/lib/calculations/financialSnapshot';
import { generateInsights } from '@/lib/calculations/insightEngine';

const fmt = (n: number) => new Intl.NumberFormat('en-IN', { maximumFractionDigits: 0 }).format(n);

const GOAL_EMOJIS: Record<string, string> = {
  education: '🎓', retirement: '🏖️', home: '🏠', vehicle: '🚗',
  emergency: '🛡️', wedding: '💒', travel: '✈️', health: '🏥', custom: '🎯',
};

const QUICK_ACTIONS = [
  { label: 'Invest', icon: Wallet, href: '/investments', bg: '#0D9488' },
  { label: 'Set Goal', icon: Target, href: '/goals', bg: '#3B82F6' },
  { label: 'Tax Plan', icon: Calculator, href: '/insights', bg: '#F59E0B' },
  { label: 'Reports', icon: FileText, href: '/insights', bg: '#8B5CF6' },
];

export default function DashboardPage() {
  const { personaData, logout } = useApp();
  const [expandedInsight, setExpandedInsight] = useState<string | null>(null);

  const snapshot = useMemo(() => personaData ? computeFinancialSnapshot(personaData) : null, [personaData]);
  const insights = useMemo(() => snapshot ? generateInsights({ snapshot }) : [], [snapshot]);

  if (!snapshot || !personaData) return null;

  const s = snapshot;
  const unreadNotifs = personaData.notifications.filter(n => !n.read).length;
  const hour = new Date().getHours();
  const greeting = hour < 12 ? 'Good morning' : hour < 17 ? 'Good afternoon' : 'Good evening';

  // SVG gauge
  const gaugeRadius = 46;
  const gaugeCircumference = 2 * Math.PI * gaugeRadius;
  const gaugeOffset = gaugeCircumference - (s.wellnessScore.overall / 100) * gaugeCircumference;
  const gaugeColor = s.wellnessScore.overall >= 70 ? '#10B981' : s.wellnessScore.overall >= 40 ? '#F59E0B' : '#DC6B6B';

  return (
    <div className="page-container">
      {/* Header */}
      <motion.div
        className="flex items-center justify-between mb-6"
        initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}
      >
        <div>
          <h2 style={{ fontSize: 'var(--text-2xl)', fontWeight: 700 }}>{greeting}, {s.firstName}</h2>
          <p className="text-sm text-muted">{new Date().toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'short', year: 'numeric' })}</p>
        </div>
        <div className="flex items-center gap-2">
          <Link href="/chat" className="btn-icon btn-ghost" style={{ position: 'relative' }}>
            <Bell size={20} />
            {unreadNotifs > 0 && (
              <span style={{ position: 'absolute', top: 2, right: 2, width: 16, height: 16, borderRadius: '50%', background: 'var(--error)', color: 'white', fontSize: '0.6rem', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700 }}>
                {unreadNotifs}
              </span>
            )}
          </Link>
          <button onClick={logout} className="btn-icon btn-ghost" title="Switch persona">
            <LogOut size={18} />
          </button>
        </div>
      </motion.div>

      {/* Net Worth Hero */}
      <motion.div
        className="hero-card mb-6"
        initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.1 }}
      >
        <p className="hero-label">Total Net Worth</p>
        <p className="hero-amount tabular-nums">₹{fmt(s.netWorth)}</p>
        <div className="hero-badges">
          {s.portfolioReturns && (
            <span className={`hero-change ${s.portfolioReturns.returnPercent >= 0 ? 'hero-change-positive' : 'hero-change-negative'}`}>
              {s.portfolioReturns.returnPercent >= 0 ? <TrendingUp size={12} /> : <TrendingDown size={12} />}
              {s.portfolioReturns.returnPercent >= 0 ? '+' : ''}{s.portfolioReturns.returnPercent}% returns
            </span>
          )}
          <span className="hero-change" style={{ background: 'rgba(255,255,255,0.15)', color: 'rgba(255,255,255,0.9)' }}>
            Savings rate: {s.savingsRate}%
          </span>
        </div>
      </motion.div>

      {/* Wellness Score + Quick Actions */}
      <motion.div
        className="flex gap-4 mb-6"
        initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.2 }}
      >
        {/* Wellness Gauge */}
        <div className="card" style={{ flex: '0 0 140px', display: 'flex', flexDirection: 'column', alignItems: 'center', padding: 'var(--space-4)' }}>
          <div className="wellness-gauge">
            <svg width="120" height="120" viewBox="0 0 120 120">
              <circle cx="60" cy="60" r={gaugeRadius} fill="none" stroke="var(--neutral-100)" strokeWidth="8" />
              <circle
                cx="60" cy="60" r={gaugeRadius} fill="none" stroke={gaugeColor} strokeWidth="8"
                strokeDasharray={gaugeCircumference} strokeDashoffset={gaugeOffset}
                strokeLinecap="round" className="progress-ring"
                style={{ transition: 'stroke-dashoffset 1s ease' }}
              />
            </svg>
            <div className="wellness-gauge-value">
              <span style={{ color: gaugeColor }}>{s.wellnessScore.overall}</span>
              <span className="wellness-gauge-label">Wellness</span>
            </div>
          </div>
          {/* Mini breakdown */}
          <div className="wellness-mini" style={{ marginTop: 'var(--space-2)', width: '100%' }}>
            {[
              { label: 'Savings', score: s.wellnessScore.savingsRate.score, color: '#0D9488' },
              { label: 'Goals', score: s.wellnessScore.goalConsistency.score, color: '#3B82F6' },
              { label: 'Emergency', score: s.wellnessScore.emergencyFundCoverage.score, color: '#F59E0B' },
            ].map(w => (
              <div key={w.label} style={{ display: 'flex', alignItems: 'center', gap: 4, marginBottom: 2 }}>
                <div style={{ flex: 1, height: 3, borderRadius: 2, background: 'var(--neutral-100)' }}>
                  <div style={{ width: `${w.score}%`, height: '100%', borderRadius: 2, background: w.color, transition: 'width 1s ease' }} />
                </div>
                <span style={{ fontSize: '0.55rem', color: 'var(--neutral-500)', minWidth: 14, textAlign: 'right' }}>{w.score}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Quick Actions */}
        <div style={{ flex: 1, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-2)' }}>
          {QUICK_ACTIONS.map(({ label, icon: Icon, href, bg }) => (
            <Link key={label} href={href} className="quick-action" style={{ background: 'var(--bg-card)', borderRadius: 'var(--radius-xl)', border: '1px solid var(--neutral-100)' }}>
              <div className="quick-action-icon" style={{ background: `${bg}15`, color: bg }}>
                <Icon size={20} />
              </div>
              <span className="quick-action-label">{label}</span>
            </Link>
          ))}
        </div>
      </motion.div>

      {/* Goals */}
      {s.processedGoals.length > 0 && (
        <motion.section
          className="mb-6"
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.3 }}
        >
          <div className="section-header">
            <h3 className="section-title">Your Goals</h3>
            <Link href="/goals" className="section-action">View all <ChevronRight size={14} style={{ display: 'inline' }} /></Link>
          </div>
          <div className="flex flex-col gap-3">
            {s.processedGoals.slice(0, 3).map((pg) => (
              <Link key={pg.goal.goalId} href="/goals" className="goal-card">
                <span style={{ fontSize: '2rem' }}>{GOAL_EMOJIS[pg.goal.category] || '🎯'}</span>
                <div className="goal-info">
                  <p className="goal-name">{pg.goal.name}</p>
                  {pg.isAchieved ? (
                    <p className="goal-target text-xs" style={{ color: 'var(--success)' }}>Goal achieved! 🎉</p>
                  ) : (
                    <p className="goal-target tabular-nums">₹{fmt(pg.goal.currentAmount)} / ₹{fmt(pg.goal.targetAmount)}</p>
                  )}
                  <div className="goal-progress-bar">
                    <div className="goal-progress-fill" style={{ width: `${pg.progressPercent}%` }} />
                  </div>
                </div>
                <div style={{ textAlign: 'right', minWidth: 50 }}>
                  {pg.isAchieved ? (
                    <span className="text-sm font-semibold" style={{ color: 'var(--success)' }}>✓</span>
                  ) : (
                    <>
                      <span className="text-sm font-semibold tabular-nums" style={{ color: pg.pacePercent >= 70 ? 'var(--success)' : pg.pacePercent >= 40 ? 'var(--warning)' : 'var(--error)' }}>
                        {pg.progressPercent}%
                      </span>
                      <p className="text-xs text-muted">{pg.pacePercent}% pace</p>
                    </>
                  )}
                </div>
              </Link>
            ))}
          </div>
        </motion.section>
      )}

      {/* AI Insights — real, personalized, data-driven */}
      {insights.length > 0 && (
        <motion.section
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.4 }}
        >
          <div className="section-header">
            <h3 className="section-title">AI Insights</h3>
            <span className="ai-badge">✦ Artha AI</span>
          </div>
          <div className="flex flex-col gap-3">
            {insights.slice(0, 4).map((rec) => {
              const isExpanded = expandedInsight === rec.recommendationId;
              return (
                <div key={rec.recommendationId} className="recommendation-card">
                  <div className="flex items-start gap-3">
                    <div className="recommendation-icon" style={{
                      background: rec.confidenceBand === 'high' ? 'var(--success-light)' :
                        rec.confidenceBand === 'medium' ? 'var(--warning-light)' : 'var(--neutral-100)',
                      color: rec.confidenceBand === 'high' ? '#065F46' :
                        rec.confidenceBand === 'medium' ? '#92400E' : 'var(--neutral-600)',
                    }}>
                      {rec.type === 'emergency_fund_gap' ? '🛡️' :
                       rec.type === 'rebalance' ? '⚖️' :
                       rec.type === 'spending_alert' ? '💸' :
                       rec.type === 'goal_adjustment' ? '🎯' : '💡'}
                    </div>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <p className="text-sm font-semibold" style={{ color: 'var(--neutral-900)', lineHeight: 1.4 }}>{rec.title}</p>
                      <p className="text-xs text-muted mt-1" style={{ lineHeight: 1.5 }}>{rec.narrativeText}</p>
                      <div className="flex items-center gap-2 mt-2" style={{ flexWrap: 'wrap' }}>
                        <span className={`badge confidence-${rec.confidenceBand}`}>
                          {rec.confidenceScore}% confidence
                        </span>
                        <button
                          className="btn-text text-xs"
                          onClick={() => setExpandedInsight(isExpanded ? null : rec.recommendationId)}
                          style={{ display: 'flex', alignItems: 'center', gap: 2, color: 'var(--primary-500)', cursor: 'pointer', border: 'none', background: 'none', padding: 0 }}
                        >
                          Why this? {isExpanded ? <ChevronUp size={12} /> : <ChevronDown size={12} />}
                        </button>
                      </div>

                      {/* "Why this?" Reasoning Chain */}
                      <AnimatePresence>
                        {isExpanded && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.2 }}
                            style={{ overflow: 'hidden' }}
                          >
                            <div className="reasoning-chain">
                              <p className="text-xs font-semibold" style={{ marginBottom: 'var(--space-2)', color: 'var(--neutral-700)' }}>Reasoning:</p>
                              {rec.reasoningChain.signals.length > 0 && (
                                <div className="flex gap-1 mb-2" style={{ flexWrap: 'wrap' }}>
                                  {rec.reasoningChain.signals.map((sig, i) => (
                                    <span key={i} className="badge badge-neutral" style={{ fontSize: '0.6rem' }}>
                                      {sig.name}: {sig.value}
                                    </span>
                                  ))}
                                </div>
                              )}
                              <ol style={{ margin: 0, paddingLeft: 'var(--space-4)', listStyleType: 'decimal' }}>
                                {rec.reasoningChain.steps.map((step, i) => (
                                  <li key={i} className="text-xs text-muted" style={{ marginBottom: 4, lineHeight: 1.4 }}>{step}</li>
                                ))}
                              </ol>
                              <p className="text-xs font-medium mt-2" style={{ color: 'var(--primary-700)', borderTop: '1px solid var(--neutral-100)', paddingTop: 'var(--space-2)' }}>
                                → {rec.reasoningChain.conclusion}
                              </p>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </motion.section>
      )}

      {/* Empty state */}
      {s.processedGoals.length === 0 && insights.length === 0 && (
        <motion.div className="empty-state" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }}>
          <div className="empty-state-icon">🚀</div>
          <p className="empty-state-title">Let&apos;s get started!</p>
          <p className="empty-state-text">Set your first financial goal or start a conversation with Artha, your AI wealth advisor.</p>
          <Link href="/chat" className="btn btn-primary mt-4">Talk to Artha</Link>
        </motion.div>
      )}
    </div>
  );
}
