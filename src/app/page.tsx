'use client';
import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'motion/react';
import { useApp } from '@/context/AppContext';
import { ALL_PERSONAS } from '@/data/seed/personas';
import { Landmark, Sparkles } from 'lucide-react';

export default function LoginPage() {
  const { selectPersona, isAuthenticated } = useApp();
  const router = useRouter();

  useEffect(() => {
    if (isAuthenticated) router.replace('/dashboard');
  }, [isAuthenticated, router]);

  const handleSelect = (id: string) => {
    selectPersona(id);
    router.push('/dashboard');
  };

  if (isAuthenticated) return null;

  return (
    <div className="auth-container">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        style={{ textAlign: 'center', marginBottom: '2rem' }}
      >
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.75rem', marginBottom: '0.5rem' }}>
          <div style={{ width: 44, height: 44, borderRadius: 12, background: 'linear-gradient(135deg, #0D9488, #0B7A70)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Landmark size={24} color="white" />
          </div>
          <h1 className="auth-logo">ArthaSetu</h1>
        </div>
        <p className="auth-subtitle">
          <Sparkles size={12} style={{ display: 'inline', marginRight: 4 }} />
          AI-Powered Wealth Management · Powered by IDBI Bank
        </p>
      </motion.div>

      <motion.div
        className="auth-card"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
      >
        <h3 style={{ textAlign: 'center', marginBottom: '0.25rem', fontSize: '1.125rem' }}>Select a Demo Persona</h3>
        <p style={{ textAlign: 'center', fontSize: '0.8rem', color: 'var(--neutral-500)', marginBottom: '1.5rem' }}>
          Each persona demonstrates different financial situations
        </p>

        <div className="persona-grid">
          {ALL_PERSONAS.map((persona, index) => (
            <motion.button
              key={persona.id}
              className="persona-card"
              onClick={() => handleSelect(persona.id)}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: 0.3 + index * 0.06 }}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
            >
              <span className="persona-emoji">{persona.avatarEmoji}</span>
              <span className="persona-name">{persona.name}</span>
              <span className="persona-detail">{persona.age} · {persona.occupation}</span>
              <span className="persona-detail">{persona.city}</span>
              <span className="persona-detail" style={{ fontSize: '0.65rem', marginTop: 4, color: 'var(--neutral-400)' }}>
                {persona.description}
              </span>
            </motion.button>
          ))}
        </div>
      </motion.div>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        style={{ marginTop: '1.5rem', fontSize: '0.7rem', color: 'rgba(255,255,255,0.35)', textAlign: 'center' }}
      >
        IDBI Innovate Hackathon 2026 · Demo Mode
      </motion.p>
    </div>
  );
}
